import {test} from 'node:test';
import assert from 'node:assert/strict';
import {centralToday,calendarDays,blankJob,jobError,overlaps,formatTime,onDay} from '../src/lib/officeCalendar.ts';
import {officeRole} from '../src/lib/redDirtCloud.ts';
import {receiptPaymentError} from '../src/lib/officeReceipt.ts';
const date='2026-12-24';
const job=(patch={})=>({id:'job-1',...blankJob('red_dirt',date),title:'Example job',...patch});
test('Central calendar survives UTC day rollover and DST',()=>{
 assert.equal(centralToday(new Date('2026-12-24T05:30:00Z')),'2026-12-23');
 assert.equal(centralToday(new Date('2027-07-01T05:30:00Z')),'2027-07-01');
 assert.equal(calendarDays(date,'week')[0],'2026-12-20');
 assert.equal(calendarDays(date,'month').length,42);
 assert.equal(calendarDays(date,'month')[0],'2026-11-29');
});
test('date-only, unknown completion time, and inclusive spans',()=>{
 assert.equal(jobError(job()),'');assert.equal(jobError(job({start_time:'08:00'})),'');
 assert.equal(jobError(job({end_date:'2026-12-26'})),'');
 assert.ok(onDay(job({end_date:'2026-12-26'}),'2026-12-26'));
 assert.equal(formatTime(null),'Time TBD');assert.equal(formatTime('13:15:00'),'1:15 PM');
});
test('bad job dates and times rejected',()=>{
 assert.ok(jobError(job({end_date:'2026-12-23'})));
 assert.ok(jobError(job({end_time:'12:00'})));
 assert.ok(jobError(job({start_time:'12:00',end_time:'11:00'})));
 assert.ok(jobError(job({start_time:'08:00',end_date:'2026-12-25'})));
 assert.ok(jobError(job({quote_amount:-1})));
});
test('overlap checks across businesses do not treat adjacent slots as overlap',()=>{
 const a=job({start_time:'09:00',end_time:'11:00'});
 const b=job({id:'job-2',business_key:'lyn_lilis',start_time:'10:00',end_time:'11:30'});
 assert.ok(overlaps(a,b));assert.equal(overlaps(a,{...b,start_time:'11:00'}),false);
 assert.equal(overlaps(a,{...a}),false);assert.equal(overlaps(a,{...b,status:'cancelled'}),false);
 assert.ok(overlaps(a,{...b,start_time:null,end_time:null}));
});
test('Only the two approved Office identities map to a role',()=>{
 assert.equal(officeRole('reddirtpropertyservicesar@gmail.com'),'owner');
 assert.equal(officeRole('lynandlilistidyhouse@gmail.com'),'lyn');
 assert.equal(officeRole('arbitrary@example.com'),null);assert.equal(officeRole(),null);
});

test('receipt with unknown payment method can be edited and saved without guessing, but email requires it',()=>{
 assert.equal(receiptPaymentError(date,'',200,false),'');
 assert.equal(receiptPaymentError(date,undefined,200,false),'');
 assert.ok(receiptPaymentError(date,'',200,true));
 assert.equal(receiptPaymentError(date,'Cash',200,true),'');
 assert.equal(receiptPaymentError(date,'Check',200,false),'');
 assert.ok(receiptPaymentError('',undefined,200,false));
 assert.ok(receiptPaymentError(date,'Cash',0,false));
 assert.ok(receiptPaymentError(date,'Cash',NaN,false));
});
