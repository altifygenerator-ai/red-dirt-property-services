import type {OfficeBusiness} from "./officeBrands";
export type JobStatus="tentative"|"scheduled"|"completed"|"cancelled";
export type BusyJob={id:string;business_key:OfficeBusiness;start_date:string;end_date:string;start_time:string|null;end_time:string|null;status:JobStatus};
export type OfficeJob=BusyJob&{owner_id:string;title:string;customer:string;phone:string;email:string;job_address:string;notes:string;quote_amount:number|null;lead_id:string|null;document_id:string|null;created_at:string;updated_at:string};
export type JobDraft=Omit<OfficeJob,"id"|"owner_id"|"created_at"|"updated_at">;
export type JobPrefill=Partial<JobDraft>;
export function centralToday(now=new Date()):string {
 const p=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
 const v=(k:string)=>p.find(x=>x.type===k)?.value||"";
 return v("year")+"-"+v("month")+"-"+v("day");
}
export const dateKey=(d:Date)=>d.toISOString().slice(0,10);
export function addDays(date:string,days:number){const d=new Date(date+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+days);return dateKey(d);}
export function weekStart(date:string){return addDays(date,-new Date(date+"T12:00:00Z").getUTCDay());}
export function moveMonth(date:string,offset:number){const d=new Date(date.slice(0,7)+"-01T12:00:00Z");d.setUTCMonth(d.getUTCMonth()+offset);return dateKey(d);}
export function calendarDays(date:string,view:"week"|"month"){const start=weekStart(view==="month"?date.slice(0,7)+"-01":date);return Array.from({length:view==="week"?7:42},(_,i)=>addDays(start,i));}
export function formatDate(date:string,fmt:Intl.DateTimeFormatOptions={month:"short",day:"numeric"}){return new Intl.DateTimeFormat("en-US",{...fmt,timeZone:"UTC"}).format(new Date(date+"T12:00:00Z"));}
export function formatTime(v:string|null){if(!v)return "Time TBD";const [h,m]=v.split(":").map(Number);return ((h+11)%12+1)+":"+String(m).padStart(2,"0")+(h<12?" AM":" PM");}
export function blankJob(business_key:OfficeBusiness,date:string,prefill:JobPrefill={}):JobDraft{return {business_key,title:"",customer:"",phone:"",email:"",job_address:"",notes:"",status:"scheduled",start_date:date,end_date:date,start_time:null,end_time:null,quote_amount:null,lead_id:null,document_id:null,...prefill};}
export function jobError(job:JobDraft){
 if(!job.title.trim()||job.title.length>180)return "Enter a job title (up to 180 characters).";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(job.start_date)||!/^\d{4}-\d{2}-\d{2}$/.test(job.end_date)||job.end_date<job.start_date||job.end_date>addDays(job.start_date,366))return "Choose valid start and end dates.";
 if((job.start_time||job.end_time)&&job.start_date!==job.end_date)return "Use a date-only block for multi-day work.";
 if(job.end_time&&(!job.start_time||job.end_time<=job.start_time))return "End time must be after start time.";
 if(job.quote_amount!==null&&(!Number.isFinite(job.quote_amount)||job.quote_amount<0||job.quote_amount>=1e10))return "Enter a valid non-negative quote.";
 return "";
}
export const onDay=(job:BusyJob,date:string)=>job.start_date<=date&&job.end_date>=date;
export function overlaps(a:BusyJob,b:BusyJob){
 if(a.id===b.id||a.status==="cancelled"||b.status==="cancelled"||a.status==="completed"||b.status==="completed"||a.start_date>b.end_date||b.start_date>a.end_date)return false;
 if(a.start_date!==a.end_date||b.start_date!==b.end_date||!a.start_time||!b.start_time||!a.end_time||!b.end_time)return true;
 return a.start_time.slice(0,5)<b.end_time.slice(0,5)&&b.start_time.slice(0,5)<a.end_time.slice(0,5);
}
