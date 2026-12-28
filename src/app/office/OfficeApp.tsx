"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { deleteCloudDoc, loadCloudDocs, saveCloudDoc, sendOfficeDocument } from "@/lib/redDirtCloud";
import LeadInbox from "./LeadInbox";
import OfficeCalendar from "./OfficeCalendar";
import type {JobPrefill} from "@/lib/officeCalendar";
import LynEstimateServices from "./LynEstimateServices";
import { receiptPaymentError } from "@/lib/officeReceipt";
import { OFFICE_BRANDS, LYN_SERVICE_CHECKLIST, businessOf, type OfficeBusiness } from "@/lib/officeBrands";

type Kind = "estimate" | "invoice" | "receipt";
type Status = "draft" | "sent" | "approved" | "declined" | "unpaid" | "partial" | "paid";
type Line = { id: string; description: string; quantity: number; price: number };
type Payment = { id: string; amount: number; date: string; method: string };
type Document = {
  id: string; number: string; kind: Kind; status: Status; businessKey?: OfficeBusiness;
  customer: string; phone: string; email: string; address: string;
  title: string; jobAddress: string; poNumber: string;
  issueDate: string; dueDate: string; notes: string; terms: string;
  lines: Line[]; taxRate: number; payments: Payment[];
  sourceEstimate?: string; sourceInvoice?: string; sourcePaymentId?: string;
  receiptDate?: string; receiptMethod?: string; receiptReference?: string; receiptBalance?: number;
  updatedAt: string;
};
type View = "dashboard" | "documents" | "editor" | "leads" | "calendar";
const STORE = "red-dirt-office-v1";
const largestNumber = (documents: Document[]) => documents.reduce((highest,doc)=>Math.max(highest,Number(doc.number.match(/\d+$/)?.[0]||0)),0);
const currency = (amount: number) => new Intl.NumberFormat("en-US", {style:"currency",currency:"USD"}).format(amount || 0);
const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
};
const plusDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate()+days);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
};
const uuid = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
const totals = (d: Document) => {
  const subtotal = d.lines.reduce((sum,line)=>sum+Math.max(0,Number(line.quantity)||0)*Math.max(0,Number(line.price)||0),0);
  const tax = subtotal*Math.max(0,Number(d.taxRate)||0)/100;
  const total = Math.round((subtotal+tax)*100)/100;
  const paid = d.payments.reduce((sum,p)=>sum+Number(p.amount||0),0);
  return { subtotal, tax, total, paid, balance: Math.max(0,total-paid) };
};
function blank(kind: Kind, businessKey: OfficeBusiness = "red_dirt"): Document {
  return {
    id:"",number:"",kind,businessKey,status:kind==="estimate"?"draft":kind==="receipt"?"paid":"unpaid",
    customer:"",phone:"",email:"",address:"",title:businessKey==="lyn_lilis"?"Cleaning Services":"",jobAddress:"",poNumber:"",
    issueDate:today(),dueDate:kind==="receipt"||(kind==="invoice"&&businessKey==="lyn_lilis")?today():plusDays(14),
    notes:"",terms:kind==="estimate"
      ?(businessKey==="lyn_lilis"?"This estimate is based on the selected services and property condition. Any added cleaning will be discussed before work begins.":"Estimate based on the scope described above. Any additional work will be discussed and approved before proceeding.")
      :kind==="receipt"?"Payment received. Thank you for your business."
      :(businessKey==="lyn_lilis"?"Payment is due at completion unless agreed otherwise.":"Payment is due by the date shown. Please reference the invoice number with your payment."),
    lines:businessKey==="lyn_lilis"&&(kind==="estimate"||kind==="invoice")?[]:[{id:uuid(),description:"",quantity:1,price:0}],taxRate:0,payments:[],
    ...(kind==="receipt"?{receiptDate:today(),receiptMethod:"",receiptReference:""}:{}),updatedAt:new Date().toISOString()
  };
}
function summary(d: Document): string {
  const t=totals(d);
  const brand=OFFICE_BRANDS[businessOf(d)];
  const label=d.kind==="estimate"?"ESTIMATE":d.kind==="receipt"?"RECEIPT":"INVOICE";
  return [
    brand.name, label+" "+d.number,
    d.title, "For: "+d.customer, "Job: "+(d.jobAddress||d.address||"Not specified"),
    ...d.lines.map(line=>line.description+" • "+line.quantity+" x "+currency(line.price)+" = "+currency(Number(line.quantity)*Number(line.price))),
    "Subtotal: "+currency(t.subtotal), ...(d.taxRate>0?["Tax: "+currency(t.tax)]:[]),
    d.kind==="receipt"?"AMOUNT RECEIVED: "+currency(t.total):"Total: "+currency(t.total),
    ...(d.kind==="invoice"?["Balance due: "+currency(t.balance),"Due: "+d.dueDate]:[]),
    ...(d.kind==="receipt"?[
      "Paid on: "+(d.receiptDate||d.issueDate),
      "Payment method: "+(d.receiptMethod||"Not specified"),
      ...(d.receiptReference?["Payment reference: "+d.receiptReference]:[]),
      ...(d.sourceInvoice?["For invoice: "+d.sourceInvoice]:[]),
      ...(typeof d.receiptBalance==="number"?["Invoice balance after payment: "+currency(d.receiptBalance)]:[])
    ]:[]),
    d.notes, d.terms, "Questions? Call or text "+brand.phone, brand.websiteLabel
  ].filter(Boolean).join("\n");
}
function normalizeDocs(input: unknown): Document[] {
  if (!Array.isArray(input) || input.length>5000) throw new Error("Invalid backup file.");
  return input.map((d: unknown) => {
    if (!d || typeof d!=="object") throw new Error("Invalid document.");
    const v=d as Partial<Document>;
    if (typeof v.id!=="string"||typeof v.number!=="string"||!["estimate","invoice","receipt"].includes(v.kind||"")||!Array.isArray(v.lines)||!Array.isArray(v.payments)|| (v.businessKey!==undefined&&!["red_dirt","lyn_lilis"].includes(v.businessKey))) throw new Error("Invalid document data.");
    return v as Document;
  });
}

export default function OfficeApp({userId,role,onSignOut}:{userId:string;role:"owner"|"lyn";onSignOut:()=>Promise<void>}) {
  const [docs,setDocs] = useState<Document[]>([]);
  const [ready,setReady] = useState(false);
  const [lastNumber,setLastNumber] = useState(0);
  const [view,setView] = useState<View>("calendar");
  const [business,setBusiness] = useState<OfficeBusiness>(role==="lyn"?"lyn_lilis":"red_dirt");
  const [editor,setEditor] = useState<Document|null>(null);
  const [printDoc,setPrintDoc] = useState<Document|null>(null);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState<"all"|"estimate"|"invoice"|"receipt">("all");
  const [alert,setAlert] = useState("");
  const [paymentAmount,setPaymentAmount] = useState("");
  const [paymentMethod,setPaymentMethod] = useState("Cash");
  const [storageError,setStorageError] = useState("");
  const [legacyDocs,setLegacyDocs] = useState<Document[]>([]);
  const [busy,setBusy] = useState(false);
  const [scheduleSeed,setScheduleSeed]=useState<JobPrefill|null>(null);
  const [scheduleKey,setScheduleKey]=useState(0);

  useEffect(()=>{
    let mounted=true;
    async function load() {
      try {
        const saved=role==="owner"?localStorage.getItem(STORE):null;
        if(saved) {
          const parsed=JSON.parse(saved) as {documents?:unknown;lastNumber?:number};
          const existing=normalizeDocs(parsed.documents||[]);
          if(mounted) {setLegacyDocs(existing);setLastNumber(Math.max(largestNumber(existing),Number(parsed.lastNumber)||0));}
        }
      } catch {if(mounted)setAlert("Older device records could not be read. Cloud records are unaffected.");}
      try {
        const rows=await loadCloudDocs<Document>();
        if(mounted) {
          const documents=rows.map(row=>row.document);
          setDocs(documents);
          setLastNumber(prev=>Math.max(prev,largestNumber(documents)));
        }
      } catch(error) {if(mounted)setStorageError(error instanceof Error?error.message:"Could not load cloud records.");}
      finally {if(mounted)setReady(true);}
    }
    void load();
    if("serviceWorker" in navigator) navigator.serviceWorker.register("/office-sw.js",{scope:"/office"}).catch(()=>{});
    return ()=>{mounted=false;};
  },[userId,role]);

  async function refreshDocuments() {
    const rows=await loadCloudDocs<Document>();
    const documents=rows.map(row=>row.document);
    setDocs(documents);
    setLastNumber(prev=>Math.max(prev,largestNumber(documents)));
  }
  async function migrateLegacy() {
    if(!window.confirm("Copy previous device-only documents to secure cloud storage? Cloud records will be kept."))return;
    setBusy(true);
    let imported=0;
    try {
      for(const original of legacyDocs) {
        if(docs.some(d=>d.id===original.id))continue;
        await saveCloudDoc(original,userId);
        imported++;
      }
      await refreshDocuments();
      setLegacyDocs([]);
      setAlert(imported+" existing documents imported to Supabase.");
    } catch(error) {await refreshDocuments().catch(()=>{});setAlert("Imported "+imported+" before an error: "+(error instanceof Error?error.message:"Unknown error"));}
    finally {setBusy(false);}
  }

  const businessDocs=useMemo(()=>docs.filter(d=>businessOf(d)===business),[docs,business]);
  const brand=OFFICE_BRANDS[business];
  const sorted=useMemo(()=>[...businessDocs].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)),[businessDocs]);
  const shown=useMemo(()=>sorted.filter(d=>(filter==="all"||d.kind===filter) && [d.number,d.customer,d.title,d.jobAddress,d.poNumber].join(" ").toLowerCase().includes(query.toLowerCase())),[sorted,query,filter]);
  const estimates=businessDocs.filter(d=>d.kind==="estimate"&&["draft","sent"].includes(d.status));
  const invoices=businessDocs.filter(d=>d.kind==="invoice"&&totals(d).balance>0.009);
  const outstanding=invoices.reduce((sum,d)=>sum+totals(d).balance,0);
  const paid=businessDocs.reduce((sum,d)=>sum+(d.kind==="invoice"?totals(d).paid:d.kind==="receipt"&&!d.sourceInvoice?totals(d).total:0),0);

  function switchBusiness(next:OfficeBusiness) {
    if(next===business||(role==="lyn"&&next!=="lyn_lilis"))return;
    if(editor&&!window.confirm("Switch businesses? Any unsaved changes in the editor will be lost."))return;
    setBusiness(next);setEditor(null);setPrintDoc(null);setScheduleSeed(null);setView("calendar");setFilter("all");setQuery("");setAlert("");
  }
  function openNew(kind: Kind) {setEditor(blank(kind,business));setView("editor");setAlert("");}
  function openEdit(d: Document) {if(role==="lyn"&&businessOf(d)!=="lyn_lilis")return;setBusiness(businessOf(d));setEditor(JSON.parse(JSON.stringify(d)) as Document);setView("editor");setAlert("");}
  function scheduleJob(seed:JobPrefill|null=null){setEditor(null);setScheduleSeed(seed);setScheduleKey(k=>k+1);setView("calendar");setAlert("");}
  function update<K extends keyof Document>(key:K,value:Document[K]) {setEditor(prev=>prev?{...prev,[key]:value}:null);}
  async function saveDocument(sendAfterSave=false) {
    if(!editor||busy)return;
    if(!editor.customer.trim() || !editor.title.trim() || !editor.lines.some(l=>l.description.trim())) {
      setAlert("Add the customer's name, job title, and at least one line item.");return;
    }
    if(sendAfterSave && (!editor.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editor.email.trim()))) {
      setAlert("Add a valid customer email before emailing this document.");return;
    }
    if(editor.kind==="receipt") {
      const paymentError=receiptPaymentError(editor.receiptDate,editor.receiptMethod,totals(editor).total,sendAfterSave);
      if(paymentError) {setAlert(paymentError);return;}
    }
    if((editor.kind==="estimate"||editor.kind==="invoice")&&businessOf(editor)==="lyn_lilis"&&editor.lines.some(line=>LYN_SERVICE_CHECKLIST.some(name=>name===line.description)&&(!(Number(line.price)>0)||!(Number(line.quantity)>0)))) {
      setAlert("Enter a price and quantity greater than zero for every selected cleaning service.");return;
    }
    const maxNum=Math.max(business==="red_dirt"?lastNumber:0,largestNumber(businessDocs));
    const incoming={...editor,businessKey:businessOf(editor),id:editor.id||uuid(),number:editor.number||(OFFICE_BRANDS[businessOf(editor)].numberPrefix+"-"+(editor.kind==="estimate"?"EST":editor.kind==="receipt"?"REC":"INV")+"-"+String(maxNum+1).padStart(4,"0")),updatedAt:new Date().toISOString(),lines:editor.lines.filter(l=>l.description.trim()).map(l=>({...l,quantity:Math.max(0,Number(l.quantity)||0),price:Math.max(0,Number(l.price)||0)})),taxRate:Math.max(0,Math.min(100,Number(editor.taxRate)||0))};
    setBusy(true);
    try {
      await saveCloudDoc(incoming,userId);
      setDocs(prev=>[incoming,...prev.filter(d=>d.id!==incoming.id)]);
      if(!editor.number&&business==="red_dirt")setLastNumber(maxNum+1);
      setEditor(null);setView("documents");
      if(sendAfterSave) {
        try {
          await sendOfficeDocument(incoming.id);
          setDocs(prev=>prev.map(d=>d.id===incoming.id?{...d,status:d.kind==="receipt"||d.status==="paid"?"paid":"sent"}:d));
          setAlert("Saved in Supabase and "+incoming.kind+" emailed to "+incoming.email+".");
        } catch(error) {setAlert("Document saved, but the email was not sent: "+(error instanceof Error?error.message:"Unknown error"));}
      } else setAlert("Saved securely in Supabase.");
    } catch(error) {setAlert(error instanceof Error?error.message:"Could not save. Please try again.");}
    finally {setBusy(false);}
  }
  async function changeStatus(d: Document,status:Status) {
    try {
      const next={...d,status,updatedAt:new Date().toISOString()};
      await saveCloudDoc(next,userId);
      setDocs(prev=>prev.map(item=>item.id===d.id?next:item));
    } catch(error) {setAlert(error instanceof Error?error.message:"Status could not be updated.");}
  }
  function convert(d: Document) {
    const copy=JSON.parse(JSON.stringify(d)) as Document;
    setEditor({...copy,businessKey:businessOf(d),id:"",number:"",kind:"invoice",status:"unpaid",sourceEstimate:d.number,payments:[],issueDate:today(),dueDate:businessOf(d)==="lyn_lilis"?today():plusDays(14),terms:businessOf(d)==="lyn_lilis"?"Payment due upon completion unless agreed otherwise.":"Payment due by the date shown. Please reference the invoice number with payment.",updatedAt:new Date().toISOString()});
    setView("editor");setAlert("Review the invoice details, then save.");
  }
  function makeReceipt(d: Document, payment: Payment, index: number) {
    const existing=docs.find(v=>businessOf(v)===businessOf(d)&&v.kind==="receipt"&&v.sourceInvoice===d.number&&v.sourcePaymentId===payment.id);
    if(existing) {openEdit(existing);return;}
    const received=Math.round(Number(payment.amount)*100)/100;
    const paidThrough=d.payments.slice(0,index+1).reduce((sum,p)=>sum+Number(p.amount||0),0);
    const remaining=Math.max(0,Math.round((totals(d).total-paidThrough)*100)/100);
    setEditor({
      ...blank("receipt",businessOf(d)),customer:d.customer,phone:d.phone,email:d.email,
      address:d.address,jobAddress:d.jobAddress,poNumber:d.poNumber,title:d.title,
      issueDate:payment.date||today(),dueDate:payment.date||today(),
      receiptDate:payment.date||today(),receiptMethod:payment.method||"Other",
      sourceInvoice:d.number,sourcePaymentId:payment.id,receiptBalance:remaining,
      lines:[{id:uuid(),description:"Payment toward "+d.number+" — "+d.title,quantity:1,price:received}],
      notes:"Payment applied to invoice "+d.number+".",
    });
    setView("editor");setAlert("Receipt prepared from the recorded payment. Review and save or email it.");
  }
  async function addPayment(d: Document) {
    const amount=Number(paymentAmount);
    if(!Number.isFinite(amount)||amount<=0||amount>totals(d).balance+0.01) {setAlert("Enter a payment amount greater than $0 and no more than the remaining balance.");return;}
    const payments=[...d.payments,{id:uuid(),amount:Math.round(amount*100)/100,date:today(),method:paymentMethod}];
    const updated={...d,payments,status:(totals({...d,payments}).balance<0.01?"paid":"partial") as Status,updatedAt:new Date().toISOString()};
    try {await saveCloudDoc(updated,userId);setDocs(prev=>prev.map(v=>v.id===d.id?updated:v));setPaymentAmount("");setAlert("Payment recorded in Supabase.");}
    catch(error) {setAlert(error instanceof Error?error.message:"Payment could not be recorded.");}
  }
  async function deleteDoc(d: Document) {
    if(!window.confirm("Permanently delete "+d.number+" from Supabase? Keep a backup if you need to preserve it.")) return;
    try {await deleteCloudDoc(d.id);setDocs(prev=>prev.filter(item=>item.id!==d.id));setAlert("Document deleted.");}
    catch(error) {setAlert(error instanceof Error?error.message:"Could not delete document.");}
  }
  async function emailOfficeDocument(d:Document) {
    if(!window.confirm("Email "+d.kind+" "+d.number+" to "+d.email+" now?"))return;
    setBusy(true);
    try {await sendOfficeDocument(d.id);setDocs(prev=>prev.map(item=>item.id===d.id?{...item,status:item.kind==="receipt"||item.status==="paid"?"paid":"sent"}:item));setAlert((d.kind==="receipt"?"Receipt":d.kind==="estimate"?"Estimate":"Invoice")+" sent to "+d.email+".");}
    catch(error) {setAlert(error instanceof Error?error.message:"Could not send document.");}
    finally {setBusy(false);}
  }
  function print(d: Document) {setPrintDoc(d);setTimeout(()=>window.print(),180);}
  function exportData() {
    const blob=new Blob([JSON.stringify({version:2,businessKey:business,exportedAt:new Date().toISOString(),lastNumber:largestNumber(businessDocs),documents:businessDocs},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob); const a=document.createElement("a");
    a.href=url; a.download=business.replace("_","-")+"-office-backup-"+today()+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    setAlert("Backup downloaded. Save it somewhere safe.");
  }
  async function importData(event:ChangeEvent<HTMLInputElement>) {
    const f=event.target.files?.[0];event.target.value="";if(!f)return;
    try {
      if(f.size>8_000_000)throw new Error("Backup is too large.");
      const parsed=JSON.parse(await f.text()) as {documents?:unknown;lastNumber?:number};
      const incoming=normalizeDocs(parsed.documents);
      if(role==="lyn"&&incoming.some(d=>businessOf(d)!=="lyn_lilis"))throw new Error("This login can only import Lyn & Lili’s documents.");
      if(!window.confirm("Merge "+incoming.length+" documents from this backup into your Supabase account? Matching records will be updated."))return;
      setBusy(true);
      for(const d of incoming)await saveCloudDoc(d,userId);
      await refreshDocuments();
      setAlert("Backup merged into your secure account.");
    } catch(error) {await refreshDocuments().catch(()=>{});setAlert(error instanceof Error?error.message:"Could not import backup.");}
    finally {setBusy(false);}
  }
  async function copySummary(d:Document) {
    try {await navigator.clipboard.writeText(summary(d));setAlert("Document summary copied. You can paste it into a text or email.");}
    catch {setAlert("Clipboard unavailable. Use Print / Save PDF instead.");}
  }
  function emailSummary(d:Document) {
    const subject=encodeURIComponent((d.kind==="estimate"?"Estimate ":d.kind==="receipt"?"Receipt ":"Invoice ")+d.number+" — "+OFFICE_BRANDS[businessOf(d)].name);
    const body=encodeURIComponent(summary(d));
    window.location.href="mailto:"+encodeURIComponent(d.email||"")+"?subject="+subject+"&body="+body;
  }
  const input=(key:keyof Document,label:string,opts?:{type?:string;placeholder?:string;required?:boolean})=>(
    <label className="rdo-field" key={key}><span>{label}</span><input type={opts?.type||"text"} value={String(editor?.[key]??"")} onChange={e=>update(key,e.target.value as never)} placeholder={opts?.placeholder||""} required={opts?.required}/></label>
  );

  const printBrand=OFFICE_BRANDS[printDoc?businessOf(printDoc):business];
  if(!ready) return <div className="rd-office"><div className="rdo-loading">Opening your office…</div></div>;
  return <div className={"rd-office"+(view==="calendar"?" rdo-schedule-view":"")}>
    <div className="rdo-top"><div className="rdo-top-inner">
      <a href="/" className="rdo-brand" aria-label="Return to Red Dirt website"><img src="/images/logo2.png" alt="" width="44" height="44"/><span>RED DIRT <small>OFFICE</small></span></a>
      <span className="rdo-top-sub">SCHEDULE · ESTIMATES · INVOICES · RECEIPTS</span>
      <button className="rdo-site rdo-signout" onClick={()=>void onSignOut()}>Sign out</button>
    </div></div>
    <main className="rdo-wrap">
      <div className="rdo-business-switch" aria-label="Choose business">
        <div><span className="rdo-switch-kicker">Working in</span><strong>{brand.name}</strong></div>
        {role==="owner"&&<div className="rdo-business-buttons">
          <button type="button" className={business==="red_dirt"?"active":""} aria-pressed={business==="red_dirt"} onClick={()=>switchBusiness("red_dirt")}>Red Dirt</button>
          <button type="button" className={business==="lyn_lilis"?"active":""} aria-pressed={business==="lyn_lilis"} onClick={()=>switchBusiness("lyn_lilis")}>Lyn & Lili's</button>
        </div>}
      </div>
      <div className="rdo-heading"><div><p className="rdo-kicker">{brand.name}</p><h1>{view==="editor"?(editor?.number||("New "+editor?.kind)) : view==="documents"?"Documents":view==="leads"?"Inquiries":view==="calendar"?"Schedule":"Your office"}</h1><p className="rdo-sub">{business==="lyn_lilis"?"Schedule appointments, estimates, invoices and payments for Lyn & Lili's.":"Schedule jobs, estimates, invoices and payment tracking for Red Dirt."}</p></div><div className="rdo-quick"><button className="rdo-btn rdo-btn-primary" onClick={()=>scheduleJob({business_key:business})}>+ Job</button><button className="rdo-btn rdo-btn-outline" onClick={()=>openNew("estimate")}>+ Estimate</button><button className="rdo-btn rdo-btn-outline" onClick={()=>openNew("invoice")}>+ Invoice</button><button className="rdo-btn rdo-btn-primary" onClick={()=>openNew("receipt")}>+ Receipt</button></div></div>
      <div className="rdo-device-note rdo-cloud-note"><strong>Secure cloud storage active.</strong> Your schedule and documents sync securely when you’re signed in. You can use the same login on your phone and computer.</div>
      {business==="red_dirt"&&legacyDocs.some(d=>!docs.some(c=>c.id===d.id))?<div className="rdo-device-note"><strong>Older Red Dirt documents found on this device.</strong> Import your existing estimates, invoices and receipts into Supabase. <button className="rdo-btn rdo-btn-primary" disabled={busy} onClick={()=>void migrateLegacy()}>Import old documents</button></div>:null}
      {storageError?<div className="rdo-error" role="alert">{storageError}</div>:null}
      {alert?<div className="rdo-notice" role="status">{alert}<button aria-label="Dismiss" onClick={()=>setAlert("")}>×</button></div>:null}
      <nav className="rdo-nav" aria-label="Office navigation"><button className={view==="calendar"?"active":""} onClick={()=>scheduleJob()}>Schedule</button><button className={view==="dashboard"?"active":""} onClick={()=>{setView("dashboard");setEditor(null);}}>Overview</button><button className={view==="documents"?"active":""} onClick={()=>{setView("documents");setEditor(null);}}>All documents</button><button className={view==="editor"?"active":""} onClick={()=>{if(!editor)setEditor(blank("estimate",business));setView("editor");}}>Editor</button><button className={view==="leads"?"active":""} onClick={()=>{setEditor(null);setView("leads");}}>Leads</button></nav>
      {view==="calendar"&&<OfficeCalendar key={scheduleKey+"-"+business} role={role} userId={userId} business={business} prefill={scheduleSeed} onDocument={id=>{const d=docs.find(x=>x.id===id);if(d)openEdit(d);else setAlert("Linked document is unavailable.");}}/>}
      {view==="leads"&&<LeadInbox key={business} business={business} onSchedule={scheduleJob}/>}
      {view==="dashboard"&&<><section className="rdo-stats"><div className="rdo-stat"><span>Open estimates</span><strong>{estimates.length}</strong><small>Draft or waiting on a decision</small></div><div className="rdo-stat"><span>Unpaid invoices</span><strong>{invoices.length}</strong><small>{currency(outstanding)} outstanding</small></div><div className="rdo-stat"><span>Payments recorded</span><strong>{currency(paid)}</strong><small>Across saved invoices</small></div></section><div className="rdo-panel"><div className="rdo-panel-head"><h2>Recent work</h2><button className="rdo-text-btn" onClick={()=>setView("documents")}>See all →</button></div>{sorted.length?sorted.slice(0,6).map(d=>renderRow(d)):<div className="rdo-empty"><h3>Ready for your first estimate?</h3><p>Create a quote, add line items, then print or save a professional PDF for the customer.</p><button className="rdo-btn rdo-btn-primary" onClick={()=>openNew("estimate")}>Create estimate</button></div>}</div></>}
      {view==="documents"&&<section className="rdo-panel"><div className="rdo-panel-head"><h2>Estimates, invoices & receipts</h2><span>{shown.length} found</span></div><div className="rdo-filters"><input type="search" aria-label="Search documents" placeholder="Search customer, job, or number…" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filter document type" value={filter} onChange={e=>setFilter(e.target.value as typeof filter)}><option value="all">All documents</option><option value="estimate">Estimates</option><option value="invoice">Invoices</option><option value="receipt">Receipts</option></select></div>{shown.length?shown.map(d=>renderRow(d)):<div className="rdo-empty"><p>No documents match yet.</p></div>}</section>}
      {view==="editor"&&editor&&<section className="rdo-editor"><div className="rdo-panel-head"><h2>{editor.number||"New "+editor.kind}</h2><button className="rdo-text-btn" onClick={()=>{setEditor(null);setView("documents");}}>Cancel</button></div><div className="rdo-form-grid">
        {input("customer","Customer / Company *",{required:true,placeholder:"Customer name or apartment manager"})}
        {input("title","Job title *",{required:true,placeholder:business==="lyn_lilis"?"Home cleaning, Airbnb turnover...":"Property cleanup, driveway work..."})}
        {input("phone","Customer phone",{type:"tel"})}
        {input("email","Customer email",{type:"email"})}
        {input("address","Billing address",{placeholder:"Street, city, state, ZIP"})}
        {input("jobAddress","Job / property address",{placeholder:"Where the work will be done"})}
        {input("poNumber","PO / unit number",{placeholder:"Optional for property managers"})}
        {input("issueDate","Document date",{type:"date"})}
        {editor.kind!=="receipt"?input("dueDate",editor.kind==="invoice"?"Payment due date":"Estimate valid until",{type:"date"}):null}
      </div>{editor.kind==="receipt"&&<div className="rdo-receipt-fields">
        {editor.sourceInvoice?<p className="rdo-device-note"><strong>Linked invoice: {editor.sourceInvoice}.</strong> This receipt covers the recorded payment, not necessarily the full invoice balance.</p>:null}
        <div className="rdo-form-grid">
          {input("receiptDate","Payment received on *",{type:"date",required:true})}
          <label className="rdo-field"><span>Payment method (required to email)</span><select value={editor.receiptMethod||""} onChange={e=>update("receiptMethod",e.target.value)}>
            <option value="">Not specified</option><option>Cash</option><option>Check</option><option>Card</option><option>Bank transfer</option><option>Other</option>
            {editor.receiptMethod&&!["Cash","Check","Card","Bank transfer","Other"].includes(editor.receiptMethod)?<option value={editor.receiptMethod}>{editor.receiptMethod}</option>:null}
          </select></label>
          {input("receiptReference","Check / transaction reference",{placeholder:"Optional check number or reference"})}
        </div>
      </div>}{businessOf(editor)==="lyn_lilis"&&(editor.kind==="estimate"||editor.kind==="invoice")?<LynEstimateServices lines={editor.lines} onChange={lines=>update("lines",lines)} />:null}
      <div className="rdo-lines"><div className="rdo-section-title"><h3>{businessOf(editor)==="lyn_lilis"&&(editor.kind==="estimate"||editor.kind==="invoice")?"Additional services or supplies":"Work and pricing"}</h3><button className="rdo-text-btn" onClick={()=>update("lines",[...editor.lines,{id:uuid(),description:"",quantity:1,price:0}])}>+ Add item</button></div>
      {(businessOf(editor)==="lyn_lilis"&&(editor.kind==="estimate"||editor.kind==="invoice")?editor.lines.filter(line=>!LYN_SERVICE_CHECKLIST.some(name=>editor.lines.find(item=>item.description===name)?.id===line.id)):editor.lines).map((line,index)=><div className="rdo-line" key={line.id}><label className="rdo-field rdo-line-desc"><span>Work / service *</span><input value={line.description} placeholder="Hauling, disposal, labor, gravel..." onChange={e=>update("lines",editor.lines.map(v=>v.id===line.id?{...v,description:e.target.value}:v))}/></label><label className="rdo-field rdo-small"><span>Qty</span><input type="number" min="0" step="0.1" value={line.quantity} onChange={e=>update("lines",editor.lines.map(v=>v.id===line.id?{...v,quantity:Number(e.target.value)}:v))}/></label><label className="rdo-field rdo-small"><span>Unit price ($)</span><input type="number" min="0" step="0.01" value={line.price} onChange={e=>update("lines",editor.lines.map(v=>v.id===line.id?{...v,price:Number(e.target.value)}:v))}/></label><strong className="rdo-line-total">{currency(Number(line.price)*Number(line.quantity))}</strong><button className="rdo-icon-btn" title="Remove item" aria-label={"Remove line "+(index+1)} disabled={editor.lines.length===1 && !(businessOf(editor)==="lyn_lilis"&&(editor.kind==="estimate"||editor.kind==="invoice"))} onClick={()=>update("lines",editor.lines.filter(v=>v.id!==line.id))}>×</button></div>)}</div>
      <div className="rdo-form-bottom"><div><label className="rdo-field"><span>Notes / scope of work</span><textarea rows={4} value={editor.notes} placeholder="What's included, access details, materials, disposal…" onChange={e=>update("notes",e.target.value)}/></label><label className="rdo-field"><span>Terms</span><textarea rows={3} value={editor.terms} onChange={e=>update("terms",e.target.value)}/></label></div><div className="rdo-totalbox"><label className="rdo-field"><span>Sales tax % (only when applicable)</span><input type="number" min="0" max="100" step="0.01" value={editor.taxRate} onChange={e=>update("taxRate",Number(e.target.value))}/></label><div><span>Subtotal</span><strong>{currency(totals(editor).subtotal)}</strong></div><div><span>Tax</span><strong>{currency(totals(editor).tax)}</strong></div><div className="rdo-grand"><span>{editor.kind==="receipt"?"Amount received":"Total"}</span><strong>{currency(totals(editor).total)}</strong></div><p>{editor.kind==="receipt"?"Only create a receipt for a payment actually received.":"Tax defaults to 0%. Check whether tax applies to this job before sending."}</p></div></div><div className="rdo-editor-actions"><button className="rdo-btn rdo-btn-outline" onClick={()=>{setEditor(null);setView("documents");}}>Cancel</button><button className="rdo-btn rdo-btn-primary" disabled={busy} onClick={()=>void saveDocument(false)}>{busy?"Saving…":"Save "+editor.kind}</button><button className="rdo-btn rdo-btn-primary" disabled={busy} onClick={()=>void saveDocument(true)}>Save & email {editor.kind}</button></div></section>}
      <section className="rdo-tools"><div><h2>Backup {brand.shortName} records</h2><p>Export only this business’s documents to Files or Drive. Importing a backup preserves the business associated with each saved document.</p></div><div className="rdo-tool-actions"><button className="rdo-btn rdo-btn-outline" onClick={exportData}>Export backup</button><label className="rdo-btn rdo-btn-outline rdo-file">Import backup<input type="file" accept=".json,application/json" onChange={importData}/></label></div></section>
      <footer className="rdo-footer">{brand.name} · {brand.phone} · <a href={brand.website} target="_blank" rel="noreferrer">Main website</a><p>To install on your phone: open this page in Safari or Chrome and choose Add to Home Screen / Install App.</p></footer>
    </main>
    {printDoc&&<div className={"rdo-print"+(businessOf(printDoc)==="lyn_lilis"?" rdo-print-lyn":"")}><header>{businessOf(printDoc)==="red_dirt"?<img src="/images/logo2.png" alt="Red Dirt Property Services LLC" width="88" height="88"/>:null}<div><h1>{printBrand.label}</h1><p>{printBrand.subLabel}</p><small>{printBrand.phone}{printBrand.secondaryPhone?" · "+printBrand.secondaryPhone:""} · {printBrand.websiteLabel}<br/>{printBrand.email}</small></div></header><div className="rdo-print-title"><h2>{printDoc.kind.toUpperCase()}</h2><strong>{printDoc.number}</strong></div>{printDoc.kind==="receipt"?<div className="rdo-print-paid">PAYMENT RECEIVED · {currency(totals(printDoc).total)}</div>:null}<div className="rdo-print-grid"><div><b>{printDoc.kind==="receipt"?"RECEIVED FROM":"BILL TO"}</b><p>{printDoc.customer}</p>{printDoc.address?<p>{printDoc.address}</p>:null}{printDoc.phone?<p>{printDoc.phone}</p>:null}{printDoc.email?<p>{printDoc.email}</p>:null}</div><div><b>{printDoc.kind==="receipt"?"PAYMENT DETAILS":"DOCUMENT DETAILS"}</b><p>Date: {printDoc.issueDate}</p>{printDoc.kind==="receipt"?<><p>Paid on: {printDoc.receiptDate||printDoc.issueDate}</p><p>Method: {printDoc.receiptMethod||"Not specified"}</p>{printDoc.receiptReference?<p>Reference: {printDoc.receiptReference}</p>:null}{printDoc.sourceInvoice?<p>Invoice: {printDoc.sourceInvoice}</p>:null}</>:<p>{printDoc.kind==="estimate"?"Valid until":"Due"}: {printDoc.dueDate}</p>}{printDoc.poNumber?<p>PO / Unit: {printDoc.poNumber}</p>:null}{printDoc.sourceEstimate?<p>From estimate: {printDoc.sourceEstimate}</p>:null}</div></div><div className="rdo-print-job"><strong>{printDoc.title}</strong>{printDoc.jobAddress?<p>Job location: {printDoc.jobAddress}</p>:null}</div><table><thead><tr><th>DESCRIPTION</th><th>QTY</th><th>RATE</th><th>AMOUNT</th></tr></thead><tbody>{printDoc.lines.map(line=><tr key={line.id}><td>{line.description}</td><td>{line.quantity}</td><td>{currency(line.price)}</td><td>{currency(Number(line.price)*Number(line.quantity))}</td></tr>)}</tbody></table><div className="rdo-print-totals"><p><span>Subtotal</span><strong>{currency(totals(printDoc).subtotal)}</strong></p>{printDoc.taxRate>0?<p><span>Tax ({printDoc.taxRate}%)</span><strong>{currency(totals(printDoc).tax)}</strong></p>:null}<p className="rdo-print-grand"><span>{printDoc.kind==="receipt"?"AMOUNT RECEIVED":"Total"}</span><strong>{currency(totals(printDoc).total)}</strong></p>{printDoc.kind==="invoice"&&<><p><span>Paid</span><strong>{currency(totals(printDoc).paid)}</strong></p><p className="rdo-print-grand"><span>Balance due</span><strong>{currency(totals(printDoc).balance)}</strong></p></>}{printDoc.kind==="receipt"&&typeof printDoc.receiptBalance==="number"?<p><span>Invoice balance after payment</span><strong>{currency(printDoc.receiptBalance)}</strong></p>:null}</div>{printDoc.notes?<div className="rdo-print-note"><b>{printDoc.kind==="receipt"?"PAYMENT NOTES":"SCOPE / NOTES"}</b><p>{printDoc.notes}</p></div>:null}{printDoc.terms?<div className="rdo-print-note"><b>TERMS</b><p>{printDoc.terms}</p></div>:null}<div className="rdo-print-thanks">Thank you for choosing {printBrand.name}.</div></div>}
  </div>;

  function renderRow(d: Document) {
    const t=totals(d);
    return <article key={d.id} className="rdo-doc">
      <div className="rdo-doc-main"><div className="rdo-doc-top"><strong>{d.title||"Untitled job"}</strong><span className={"rdo-pill rdo-"+d.status}>{d.status}</span><span className="rdo-kind">{d.kind}</span></div><div className="rdo-doc-meta">{d.customer} · {d.number} · {d.issueDate}{d.poNumber?" · PO "+d.poNumber:""}{d.sourceInvoice?" · Invoice "+d.sourceInvoice:""}</div><div className="rdo-doc-value">{currency(t.total)}{d.kind==="invoice"&&t.balance>0.009?<span> · {currency(t.balance)} due</span>:null}</div></div>
      <div className="rdo-doc-actions">
        <button onClick={()=>openEdit(d)}>Edit</button>{d.kind!=="receipt"&&<button onClick={()=>scheduleJob({business_key:businessOf(d),title:d.title,customer:d.customer,phone:d.phone,email:d.email,job_address:d.jobAddress||d.address,quote_amount:t.total,document_id:d.id})}>Schedule job</button>}<button onClick={()=>print(d)}>Print / PDF</button>
        {<button disabled={busy||!d.email} onClick={()=>void emailOfficeDocument(d)}>Email {d.kind}</button>}{d.kind==="estimate"?<button onClick={()=>emailSummary(d)}>Email text</button>:null}
        <button onClick={()=>void copySummary(d)}>Copy text</button>
        {d.kind==="estimate"&&<><button onClick={()=>convert(d)}>Make invoice</button>{d.status!=="approved"&&<button onClick={()=>void changeStatus(d,"approved")}>Mark approved</button>}{d.status==="draft"&&<button onClick={()=>void changeStatus(d,"sent")}>Mark sent</button>}</>}
        {d.kind==="invoice"&&t.balance>0.009&&<details className="rdo-payment"><summary>Record payment</summary><div><input aria-label="Payment amount" type="number" min="0.01" max={t.balance} step="0.01" placeholder={"Up to "+currency(t.balance)} value={paymentAmount} onChange={e=>setPaymentAmount(e.target.value)}/><select aria-label="Payment method" value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)}><option>Cash</option><option>Check</option><option>Card</option><option>Bank transfer</option><option>Other</option></select><button onClick={()=>void addPayment(d)}>Save payment</button></div></details>}
        {d.kind==="invoice"&&d.payments.length>0&&<details className="rdo-payment"><summary>Receipts ({d.payments.length})</summary><div>{d.payments.map((payment,index)=>{
          const existing=docs.find(doc=>businessOf(doc)===businessOf(d)&&doc.kind==="receipt"&&doc.sourceInvoice===d.number&&doc.sourcePaymentId===payment.id);
          return <button key={payment.id} onClick={()=>makeReceipt(d,payment,index)}>{existing?"Open receipt: ":"Create receipt: "}{currency(payment.amount)} · {payment.date} · {payment.method}</button>;
        })}</div></details>}
        <button className="rdo-danger" onClick={()=>void deleteDoc(d)}>Delete</button>
      </div>
    </article>;
  }
}
