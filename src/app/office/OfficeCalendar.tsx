"use client";
import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import type {OfficeBusiness} from "@/lib/officeBrands";
import {dataRequest} from "@/lib/redDirtCloud";
import {addDays,blankJob,calendarDays,centralToday,formatDate,formatTime,jobError,moveMonth,onDay,overlaps,type BusyJob,type JobDraft,type JobPrefill,type OfficeJob,type JobStatus} from "@/lib/officeCalendar";

const brands={red_dirt:"Red Dirt",lyn_lilis:"Lyn & Lili’s"};
const money=(n:number)=>n.toLocaleString("en-US",{style:"currency",currency:"USD"});
type CalendarRow=BusyJob&Partial<OfficeJob>;
const isFull=(job:CalendarRow):job is OfficeJob=>typeof job.title==="string"&&Boolean(job.updated_at);
const timeLabel=(job:BusyJob)=>formatTime(job.start_time)+(job.end_time?" – "+formatTime(job.end_time):"");
const label=(job:CalendarRow)=>isFull(job)?job.title:brands[job.business_key]+" occupied";
export default function OfficeCalendar({role,userId,business,prefill,onDocument}:{role:"owner"|"lyn";userId:string;business:OfficeBusiness;prefill:JobPrefill|null;onDocument:(id:string)=>void}){
 const [date,setDate]=useState(centralToday);
 const [mode,setMode]=useState<"week"|"month">("week");
 const [filter,setFilter]=useState<"all"|OfficeBusiness>("all");
 const [rows,setRows]=useState<CalendarRow[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [selected,setSelected]=useState<{id?:string;updated_at?:string;draft:JobDraft}|null>(prefill?{draft:blankJob(role==="lyn"?"lyn_lilis":business,centralToday(),prefill)}:null);
 const [busy,setBusy]=useState(false);
 const [showCancelled,setShowCancelled]=useState(false);
 const formRef=useRef<HTMLDivElement|null>(null);
 const editing=selected!==null;
 useEffect(()=>{if(editing)formRef.current?.scrollIntoView({block:"nearest",behavior:"instant"});},[editing]);
 const days=useMemo(()=>calendarDays(date,mode),[date,mode]);
 const first=days[0],last=days[days.length-1];
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try{
   const range="start_date=lte."+last+"&end_date=gte."+first+"&order=start_date.asc,start_time.asc.nullsfirst";
   const [own,shared]=await Promise.all([dataRequest("red_dirt_office_jobs?select=*&"+range) as Promise<OfficeJob[]>,dataRequest("red_dirt_office_calendar_busy?select=*&"+range) as Promise<BusyJob[]>]);
   const map=new Map<string,CalendarRow>(shared.map(r=>[r.id,r]));own.forEach(r=>map.set(r.id,r));
   setRows([...map.values()].sort((a,b)=>(a.start_date+(a.start_time||"")).localeCompare(b.start_date+(b.start_time||""))));
  }catch(e){setRows([]);setError(e instanceof Error?e.message:"Could not load calendar.");}
  finally{setLoading(false);}
 },[first,last]);
 useEffect(()=>{void load()},[load]);
 const visible=rows.filter(r=>(filter==="all"||r.business_key===filter)&&(showCancelled||r.status!=="cancelled"));
 const dayRows=visible.filter(r=>onDay(r,date));
 const newJob=(day=date)=>{setNotice("");setSelected({draft:blankJob(role==="lyn"?"lyn_lilis":business,day)});};
 const edit=(row:CalendarRow)=>{
   if(!isFull(row)||role==="lyn"&&row.business_key!=="lyn_lilis")return;
   const {id,owner_id,created_at,updated_at,...draft}=row;
   void owner_id;void created_at;
   setNotice("");setSelected({id,updated_at,draft:{...draft,start_time:draft.start_time?.slice(0,5)||null,end_time:draft.end_time?.slice(0,5)||null}});
 };
 function change<K extends keyof JobDraft>(key:K,value:JobDraft[K]){setSelected(s=>s?{...s,draft:{...s.draft,[key]:value}}:s);}
 async function save(){
  if(!selected||busy)return;
  const d=selected.draft;const validation=jobError(d);
  if(validation){setError(validation);return;}
  if(role==="lyn"&&d.business_key!=="lyn_lilis"){setError("This login can only schedule Lyn & Lili’s.");return;}
  setBusy(true);setError("");setNotice("");
  try{
   // Recheck the target dates, including schedules outside the visible calendar period.
   const blocks=await dataRequest("red_dirt_office_calendar_busy?select=*&start_date=lte."+d.end_date+"&end_date=gte."+d.start_date) as BusyJob[];
   const conflicts=blocks.filter(b=>overlaps({...d,id:selected.id||"new"},b));
   if(conflicts.length&&!window.confirm("There "+(conflicts.length===1?"is one":"are "+conflicts.length)+" overlapping schedule block(s). Separate crews may be fine. Save this appointment anyway?"))return;
   const result=selected.id
    ?await dataRequest("red_dirt_office_jobs?id=eq."+encodeURIComponent(selected.id)+"&updated_at=eq."+encodeURIComponent(selected.updated_at||""),"PATCH",d,"return=representation")
    :await dataRequest("red_dirt_office_jobs","POST",[{id:crypto.randomUUID(),owner_id:userId,...d}],"return=representation");
   if(!Array.isArray(result)||result.length!==1)throw new Error("The appointment was not saved. It may have changed on another device; refresh and try again.");
   setSelected(null);setDate(d.start_date);setNotice("Schedule saved.");await load();
  }catch(e){setError(e instanceof Error?e.message:"Could not save schedule.");}
  finally{setBusy(false);}
 }
 return <section className="rdo-panel rdo-calendar">
  <div className="rdo-panel-head"><div><h2>Shared schedule</h2><p className="rdo-sub">Central Time · Both businesses, one calendar. {role==="lyn"?"Other business time blocks show availability only.":"Select any job to make changes."}</p></div><button type="button" className="rdo-btn rdo-btn-primary" onClick={()=>newJob()}>+ Schedule job</button></div>
  <div className="rdo-calendar-controls"><div className="rdo-cal-date"><button aria-label="Previous period" onClick={()=>setDate(d=>mode==="week"?addDays(d,-7):moveMonth(d,-1))}>‹</button><strong>{mode==="week"?formatDate(first)+" – "+formatDate(last,{month:"short",day:"numeric",year:"numeric"}):formatDate(date,{month:"long",year:"numeric"})}</strong><button aria-label="Next period" onClick={()=>setDate(d=>mode==="week"?addDays(d,7):moveMonth(d,1))}>›</button><button onClick={()=>setDate(centralToday())}>Today</button></div><div className="rdo-cal-filters"><label><span>View</span><select value={mode} onChange={e=>setMode(e.target.value as "week"|"month")}><option value="week">Week</option><option value="month">Month</option></select></label><label><span>Business</span><select value={filter} onChange={e=>setFilter(e.target.value as typeof filter)}><option value="all">Both</option><option value="red_dirt">Red Dirt</option><option value="lyn_lilis">Lyn & Lili’s</option></select></label><button type="button" onClick={()=>void load()} disabled={loading}>Refresh</button></div></div>
  <div className="rdo-cal-legend"><span className="rd-cal-red">Red Dirt</span><span className="rd-cal-lyn">Lyn & Lili’s</span><label><input type="checkbox" checked={showCancelled} onChange={e=>setShowCancelled(e.target.checked)}/> Show cancelled</label></div>
  {error&&<p className="rdo-error" role="alert">{error}</p>}{notice&&<p className="rdo-notice" role="status">{notice}</p>}
  {loading?<p className="rdo-loading">Loading schedule…</p>:<><div className={"rdo-cal-grid "+(mode==="month"?"rdo-cal-month":"rdo-cal-week")} aria-label="Calendar days">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=><div className="rdo-cal-weekday" key={d}>{d}</div>)}{days.map(day=><div key={day} className={"rdo-cal-cell"+(day===date?" rdo-cal-selected":"")+(mode==="month"&&day.slice(0,7)!==date.slice(0,7)?" rdo-cal-outside":"")}><button className="rdo-cal-day" aria-pressed={day===date} onClick={()=>setDate(day)}>{mode==="month"?Number(day.slice(8)):formatDate(day)}</button>{visible.filter(r=>onDay(r,day)).map(r=><button type="button" key={r.id} className={"rdo-cal-block "+(r.business_key==="red_dirt"?"rd-cal-red":"rd-cal-lyn")+" rdo-cal-"+r.status} onClick={()=>{setDate(day);edit(r)}} title={label(r)}><span>{timeLabel(r)}</span><strong>{label(r)}</strong></button>)}</div>)}</div>
  <div className="rdo-cal-agenda"><div className="rdo-panel-head"><h3>{formatDate(date,{weekday:"long",month:"long",day:"numeric"})}</h3><button className="rdo-text-btn" onClick={()=>newJob(date)}>+ Add on this day</button></div>{dayRows.length?dayRows.map(r=><article key={r.id} className={"rdo-cal-agenda-item "+(r.business_key==="red_dirt"?"rd-cal-red":"rd-cal-lyn")}><div><strong>{label(r)}</strong><small>{brands[r.business_key]} · {timeLabel(r)} · {r.status}</small>{isFull(r)&&<p>{[r.customer,r.job_address,r.quote_amount!==null?money(r.quote_amount)+" quoted":""].filter(Boolean).join(" · ")}</p>}</div>{isFull(r)&&<button className="rdo-btn rdo-btn-outline" onClick={()=>edit(r)}>Edit</button>}</article>):<p className="rdo-sub">No jobs scheduled for this day.</p>}</div></>}
  {selected&&<div className="rdo-cal-editor" ref={formRef}><div className="rdo-panel-head"><h3>{selected.id?"Edit scheduled job":"Schedule a job"}</h3><button type="button" className="rdo-text-btn" onClick={()=>setSelected(null)}>Close</button></div><div className="rdo-form-grid">
   <label className="rdo-field"><span>Business</span><select disabled={role==="lyn"||!!selected.id||!!selected.draft.document_id||!!selected.draft.lead_id} value={selected.draft.business_key} onChange={e=>change("business_key",e.target.value as OfficeBusiness)}><option value="red_dirt">Red Dirt</option><option value="lyn_lilis">Lyn & Lili’s</option></select></label>
   <label className="rdo-field"><span>Status</span><select value={selected.draft.status} onChange={e=>change("status",e.target.value as JobStatus)}><option value="tentative">Tentative</option><option value="scheduled">Scheduled</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label>
   {(["title","customer","phone","email","job_address"] as const).map((k,i)=><label key={k} className="rdo-field"><span>{["Job title *","Customer (optional)","Phone","Email","Job address"][i]}</span><input required={k==="title"} type={k==="email"?"email":k==="phone"?"tel":"text"} value={selected.draft[k]} onChange={e=>change(k,e.target.value)}/></label>)}
   <label className="rdo-field"><span>Quoted price ($)</span><input type="number" min="0" step=".01" value={selected.draft.quote_amount??""} onChange={e=>change("quote_amount",e.target.value===""?null:Number(e.target.value))}/></label>
   <label className="rdo-field"><span>Start date</span><input type="date" value={selected.draft.start_date} onChange={e=>{const v=e.target.value;setSelected(s=>s?{...s,draft:{...s.draft,start_date:v,end_date:s.draft.end_date<v?v:s.draft.end_date}}:s)}}/></label>
   <label className="rdo-field"><span>End date (inclusive)</span><input type="date" min={selected.draft.start_date} value={selected.draft.end_date} onChange={e=>change("end_date",e.target.value)}/></label>
   <label className="rdo-field"><span>Start time (optional)</span><input type="time" value={selected.draft.start_time||""} onChange={e=>change("start_time",e.target.value||null)}/></label>
   <label className="rdo-field"><span>End time (optional)</span><input type="time" value={selected.draft.end_time||""} onChange={e=>change("end_time",e.target.value||null)}/></label>
   <label className="rdo-field"><span>Private job notes</span><textarea rows={3} value={selected.draft.notes} onChange={e=>change("notes",e.target.value)}/></label>
  </div>{selected.draft.document_id&&<button className="rdo-text-btn" onClick={()=>onDocument(selected.draft.document_id!)}>Open linked estimate / invoice</button>}{selected.draft.lead_id&&<p className="rdo-sub">Linked to an existing lead.</p>}<div className="rdo-editor-actions"><button className="rdo-btn rdo-btn-outline" onClick={()=>setSelected(null)}>Cancel edit</button><button className="rdo-btn rdo-btn-primary" disabled={busy} onClick={()=>void save()}>{busy?"Saving…":"Save schedule"}</button></div><p className="rdo-sub">No invoice, customer notification or payment is created by scheduling.</p></div>}
 </section>
}
