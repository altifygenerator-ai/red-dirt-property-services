"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getAccessToken, RED_DIRT_PUBLISHABLE_KEY, RED_DIRT_SUPABASE_URL } from "@/lib/redDirtCloud";

import type {JobPrefill} from "@/lib/officeCalendar";

type Business = "red_dirt" | "lyn_lilis";
type Status = "new" | "contacted" | "quoted" | "booked" | "closed";
type Lead = {
 id:string; business_key:Business;name:string;phone:string;email:string;service:string;
 location:string;details:string;source_page:string;referrer:string;utm_source:string;
 utm_medium:string;utm_campaign:string;channel:string;extra:Record<string,unknown>;
 status:Status;staff_notes:string;created_at:string;updated_at:string;
};
type Event = {id:string;business_key:Business;event_type:string;channel:string;utm_source:string;utm_medium:string;created_at:string};
const channelLabel = (x:{channel:string;utm_source?:string;utm_medium?:string}) => x.channel==="campaign" && /google/i.test(x.utm_source||"") ? "Google Ads" : x.channel.replaceAll("_"," ");
const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const names:Record<Business,string>={red_dirt:"Red Dirt",lyn_lilis:"Lyn & Lili's"};
const statuses:Status[]=["new","contacted","quoted","booked","closed"];
const format=(iso:string)=>new Date(iso).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
async function request<T>(path:string,options?:RequestInit):Promise<T> {
 const token=await getAccessToken();
 const response=await fetch(RED_DIRT_SUPABASE_URL+"/rest/v1/"+path,{
  ...options,cache:"no-store",
  headers:{
   apikey:RED_DIRT_PUBLISHABLE_KEY,Authorization:"Bearer "+token,
   "Content-Type":"application/json",...(options?.headers||{}),
  },
 });
 if(!response.ok)throw new Error("Lead inbox request failed ("+response.status+").");
 if(response.status===204)return null as T;
 return response.json() as Promise<T>;
}
export default function LeadInbox({business,onSchedule}:{business:Business;onSchedule:(seed:JobPrefill)=>void}) {
 const [leads,setLeads]=useState<Lead[]>([]);
 const [events,setEvents]=useState<Event[]>([]);

 const [query,setQuery]=useState("");
 const [period,setPeriod]=useState("30");
 const [finance,setFinance]=useState<Record<string,{quote:string;revenue:string;cost:string;followup:string}>>({});
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [saving,setSaving]=useState<string|null>(null);
 const [drafts,setDrafts]=useState<Record<string,string>>({});
 const [message,setMessage]=useState("");
 const refresh=useCallback(async()=>{
  setLoading(true);setError("");
  try{
   const [items,clicks]=await Promise.all([
    request<Lead[]>("local_service_leads?select=id,business_key,name,phone,email,service,location,details,source_page,referrer,utm_source,utm_medium,utm_campaign,channel,extra,status,staff_notes,created_at,updated_at&order=created_at.desc&limit=500"),
    request<Event[]>("local_service_events?select=id,business_key,event_type,channel,utm_source,utm_medium,created_at&order=created_at.desc&limit=1000"),
   ]);
   setLeads(items);setEvents(clicks);
   setDrafts(Object.fromEntries(items.map(l=>[l.id,l.staff_notes||""])));
   setFinance(Object.fromEntries(items.map(l=>{const g=(l.extra?.officeGrowth||{}) as Record<string,unknown>;return [l.id,{quote:String(g.quote??""),revenue:String(g.revenue??""),cost:String(g.cost??""),followup:String(g.followup??"")}];})));
  }catch(e){setError(e instanceof Error?e.message:"Could not load leads.");}
  finally{setLoading(false);}
 },[]);
 useEffect(()=>{void refresh();},[refresh]);
 const cutoff=period==="all"?0:Date.now()-Number(period)*86400000;
 const visible=useMemo(()=>leads.filter(l=>l.business_key===business&&new Date(l.created_at).getTime()>=cutoff&&
   [l.name,l.service,l.location,l.phone,l.email,l.channel].join(" ").toLowerCase().includes(query.toLowerCase())),[business,leads,query,cutoff]);
 const relevantEvents=events.filter(e=>e.business_key===business&&new Date(e.created_at).getTime()>=cutoff);
 const cohort=leads.filter(l=>l.business_key===business&&new Date(l.created_at).getTime()>=cutoff);
 const channels=Array.from(new Set(cohort.map(channelLabel))).map(source=>{const rows=cohort.filter(l=>channelLabel(l)===source);return {source,inquiries:rows.length,booked:rows.filter(l=>l.status==="booked").length};});
 const newCount=visible.filter(l=>l.status==="new").length;
 const bookedCount=visible.filter(l=>l.status==="booked").length;
 async function patch(lead:Lead,updates:Partial<Pick<Lead,"status"|"staff_notes"|"extra">>) {
  setSaving(lead.id);setMessage("");
  try {
   const update={...updates,updated_at:new Date().toISOString()};
   await request<null>("local_service_leads?id=eq."+encodeURIComponent(lead.id),{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify(update)});
   setLeads(prev=>prev.map(l=>l.id===lead.id?{...l,...update}:l));
   setMessage("Lead updated.");
  } catch(e){setError(e instanceof Error?e.message:"Could not save lead.");}
  finally{setSaving(null);}
 }
 return <section className="rdo-panel rdo-leads">
  <div className="rdo-panel-head"><div><h2>Customer inquiries</h2><p className="rdo-sub">Quotes received through your websites. Contact clicks are counted separately; they are not confirmed leads.</p></div><button className="rdo-btn rdo-btn-outline" disabled={loading} onClick={()=>void refresh()}>Refresh</button></div>
  {error?<div className="rdo-error" role="alert">{error}</div>:null}
  {message?<div className="rdo-notice" role="status">{message}</div>:null}
  <div className="rdo-filters"><span className="rdo-leads-business-name">{names[business]} inquiries</span><select aria-label="Lead date range" value={period} onChange={e=>setPeriod(e.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">All recorded</option></select><input type="search" placeholder="Search leads..." aria-label="Search leads" value={query} onChange={e=>setQuery(e.target.value)}/></div>
  <div className="rdo-lead-summary"><div><strong>{visible.length}</strong><span>Stored inquiries</span></div><div><strong>{newCount}</strong><span>New</span></div><div><strong>{bookedCount}</strong><span>Booked</span></div><div><strong>{relevantEvents.filter(e=>e.event_type==="call_click").length}</strong><span>Call-button clicks*</span></div><div><strong>{relevantEvents.filter(e=>e.event_type==="text_click").length}</strong><span>Text-button clicks*</span></div></div>
  <div className="rdo-lead-card"><h3>Inquiry sources</h3>{channels.length?channels.map(c=><p key={c.source}>{c.source}: {c.inquiries} inquiries · {c.booked} currently booked</p>):<p>No recorded inquiries in this period.</p>}<p className="rdo-lead-hint">Based on available records (up to 500 leads). Booked is current status, not completed revenue.</p></div>
  <p className="rdo-lead-hint">*Click counts are from the most recent 1,000 recorded interactions, not verified calls or texts. Sources marked “AI search” are based on detectable referrals, not guaranteed AI citations.</p>
  {loading?<div className="rdo-loading">Loading secure lead records…</div>:visible.length===0?<div className="rdo-empty"><h3>No matching inquiries yet</h3><p>New website quote requests will appear here after the updated sites are deployed.</p></div>:visible.map(lead=><article className="rdo-lead-card" key={lead.id}>
   <div className="rdo-lead-head"><div><strong>{lead.name}</strong><span className="rdo-kind">{names[lead.business_key]}</span><small>{format(lead.created_at)}</small></div><label className="rdo-field"><span>Status</span><select disabled={saving===lead.id} value={lead.status} onChange={e=>void patch(lead,{status:e.target.value as Status})}>{statuses.map(s=><option key={s} value={s}>{s[0].toUpperCase()+s.slice(1)}</option>)}</select></label></div>
   <p><strong>Job:</strong> {lead.service} · {lead.location||"Location not supplied"}</p><button type="button" className="rdo-btn rdo-btn-outline" onClick={()=>onSchedule({business_key:lead.business_key,title:lead.service||"Customer inquiry",customer:lead.name,email:lead.email,phone:lead.phone,job_address:lead.location,notes:lead.details,lead_id:lead.id,quote_amount:finance[lead.id]?.quote?Number(finance[lead.id].quote):null})}>Schedule this lead</button>
   {lead.details?<p className="rdo-lead-details">{lead.details}</p>:null}
   <div className="rdo-lead-contact"><a href={"tel:"+lead.phone}>Call {lead.phone}</a>{lead.phone?<a href={"sms:"+lead.phone}>Text customer</a>:null}{lead.email?<a href={"mailto:"+lead.email}>Email customer</a>:null}</div>
   <p className="rdo-lead-source"><strong>Source:</strong> {channelLabel(lead)}{lead.utm_source?" · "+lead.utm_source:""}{lead.utm_campaign?" · "+lead.utm_campaign:""}</p>
   {lead.source_page?<p className="rdo-lead-source">Page: {lead.source_page}</p>:null}
   {lead.referrer?<p className="rdo-lead-source">Referrer: {lead.referrer}</p>:null}
   <label className="rdo-field"><span>Private follow-up notes</span><textarea rows={2} value={drafts[lead.id]??""} onChange={e=>setDrafts(p=>({...p,[lead.id]:e.target.value}))} placeholder="Followed up, estimated price, next action…"/></label>
   {business==="red_dirt"&&finance[lead.id]?<div className="rdo-filters" style={{flexWrap:"wrap",margin:"12px 0"}}>{(["quote","revenue","cost"] as const).map(key=><label className="rdo-field" key={key}><span>{key==="quote"?"Quoted ($)":key==="revenue"?"Completed revenue ($)":"Direct job costs ($)"}</span><input type="number" min="0" step="0.01" value={finance[lead.id][key]} onChange={e=>setFinance(prev=>({...prev,[lead.id]:{...prev[lead.id],[key]:e.target.value}}))}/></label>)}<label className="rdo-field"><span>Next follow-up</span><input type="date" value={finance[lead.id].followup} onChange={e=>setFinance(prev=>({...prev,[lead.id]:{...prev[lead.id],followup:e.target.value}}))}/></label>{finance[lead.id].revenue!==""&&finance[lead.id].cost!==""?<p>Direct contribution: {money(Number(finance[lead.id].revenue)-Number(finance[lead.id].cost))}</p>:null}</div>:null}
   <button className="rdo-btn rdo-btn-outline" disabled={saving===lead.id} onClick={()=>{const g=finance[lead.id];if(business==="red_dirt"&&g&&[g.quote,g.revenue,g.cost].some(v=>v!==""&&(!Number.isFinite(Number(v))||Number(v)<0))){setError("Enter non-negative financial amounts.");return;}void patch(lead,{staff_notes:(drafts[lead.id]||"").slice(0,5000),...(business==="red_dirt"&&g?{extra:{...lead.extra,officeGrowth:{quote:g.quote===""?null:Number(g.quote),revenue:g.revenue===""?null:Number(g.revenue),cost:g.cost===""?null:Number(g.cost),followup:g.followup}}}:{})});}}>{saving===lead.id?"Saving…":"Save lead details"}</button>
  </article>)}
 </section>;
}
