-- Additive Office-only scheduling and scoped Lyn access. No existing customer rows are rewritten.
create schema if not exists red_dirt_office_private;
revoke all on schema red_dirt_office_private from public, anon, authenticated;

create table public.red_dirt_office_jobs (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id),
 business_key text not null check (business_key in ('red_dirt','lyn_lilis')),
 title text not null check (length(btrim(title)) between 1 and 180),
 customer text not null default '' check (length(customer)<=180),
 phone text not null default '' check (length(phone)<=80),
 email text not null default '' check (length(email)<=254),
 job_address text not null default '' check (length(job_address)<=500),
 notes text not null default '' check (length(notes)<=5000),
 status text not null default 'scheduled' check (status in ('tentative','scheduled','completed','cancelled')),
 start_date date not null,
 end_date date not null check (end_date >= start_date and end_date <= start_date + 366),
 start_time time,
 end_time time,
 quote_amount numeric(12,2) check (quote_amount >= 0),
 lead_id uuid references public.local_service_leads(id) on delete set null,
 document_id uuid references public.red_dirt_office_documents(id) on delete set null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check ((start_time is null and end_time is null) or (start_date=end_date and start_time is not null and (end_time is null or end_time>start_time)))
);
create index red_dirt_office_jobs_dates_idx on public.red_dirt_office_jobs(start_date,end_date);
create index red_dirt_office_jobs_business_idx on public.red_dirt_office_jobs(business_key,start_date);
alter table public.red_dirt_office_jobs enable row level security;
revoke all on public.red_dirt_office_jobs from public, anon, authenticated;
grant select, insert, update on public.red_dirt_office_jobs to authenticated;

create policy office_jobs_select on public.red_dirt_office_jobs for select to authenticated using (
 (select auth.uid()) is not null and ((select lower(auth.jwt()->>'email'))='reddirtpropertyservicesar@gmail.com'
 or (business_key='lyn_lilis' and (select lower(auth.jwt()->>'email'))='lynandlilistidyhouse@gmail.com'))
);
create policy office_jobs_insert on public.red_dirt_office_jobs for insert to authenticated with check (
 owner_id=(select auth.uid()) and ((select lower(auth.jwt()->>'email'))='reddirtpropertyservicesar@gmail.com'
 or (business_key='lyn_lilis' and (select lower(auth.jwt()->>'email'))='lynandlilistidyhouse@gmail.com'))
 and (lead_id is null or exists(select 1 from public.local_service_leads l where l.id=lead_id and l.business_key=red_dirt_office_jobs.business_key))
 and (document_id is null or exists(select 1 from public.red_dirt_office_documents d where d.id=document_id and coalesce(d.document->>'businessKey','red_dirt')=red_dirt_office_jobs.business_key and d.kind in ('estimate','invoice')))
);
create policy office_jobs_update on public.red_dirt_office_jobs for update to authenticated using (
 (select auth.uid()) is not null and ((select lower(auth.jwt()->>'email'))='reddirtpropertyservicesar@gmail.com'
 or (business_key='lyn_lilis' and (select lower(auth.jwt()->>'email'))='lynandlilistidyhouse@gmail.com'))
) with check (
 (select auth.uid()) is not null and ((select lower(auth.jwt()->>'email'))='reddirtpropertyservicesar@gmail.com'
 or (business_key='lyn_lilis' and (select lower(auth.jwt()->>'email'))='lynandlilistidyhouse@gmail.com'))
 and (lead_id is null or exists(select 1 from public.local_service_leads l where l.id=lead_id and l.business_key=red_dirt_office_jobs.business_key))
 and (document_id is null or exists(select 1 from public.red_dirt_office_documents d where d.id=document_id and coalesce(d.document->>'businessKey','red_dirt')=red_dirt_office_jobs.business_key and d.kind in ('estimate','invoice')))
);

-- Both businesses see a shared calendar. This projection deliberately excludes every customer field,
-- job description, quote, and document/lead reference; clients have no write permission.
create table public.red_dirt_office_calendar_busy (
 id uuid primary key references public.red_dirt_office_jobs(id) on delete cascade,
 business_key text not null check(business_key in ('red_dirt','lyn_lilis')),
 start_date date not null, end_date date not null,
 start_time time, end_time time,
 status text not null check(status in ('tentative','scheduled','completed','cancelled'))
);
alter table public.red_dirt_office_calendar_busy enable row level security;
revoke all on public.red_dirt_office_calendar_busy from public, anon, authenticated;
grant select on public.red_dirt_office_calendar_busy to authenticated;
create policy office_busy_select on public.red_dirt_office_calendar_busy for select to authenticated using (
 (select auth.uid()) is not null and (select lower(auth.jwt()->>'email')) in ('reddirtpropertyservicesar@gmail.com','lynandlilistidyhouse@gmail.com')
);
create function red_dirt_office_private.update_calendar_busy() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if TG_OP='DELETE' then
  delete from public.red_dirt_office_calendar_busy where id=old.id;
  return old;
 end if;
 insert into public.red_dirt_office_calendar_busy(id,business_key,start_date,end_date,start_time,end_time,status)
 values(new.id,new.business_key,new.start_date,new.end_date,new.start_time,new.end_time,new.status)
 on conflict(id) do update set business_key=excluded.business_key,start_date=excluded.start_date,end_date=excluded.end_date,start_time=excluded.start_time,end_time=excluded.end_time,status=excluded.status;
 return new;
end $$;
revoke all on function red_dirt_office_private.update_calendar_busy() from public, anon, authenticated;
create trigger office_calendar_busy_sync after insert or update or delete on public.red_dirt_office_jobs for each row execute function red_dirt_office_private.update_calendar_busy();

create function red_dirt_office_private.protect_job_identity() returns trigger language plpgsql set search_path='' as $$
begin
 if new.id<>old.id or new.owner_id<>old.owner_id or new.business_key<>old.business_key or new.created_at<>old.created_at then
  raise exception 'Job ownership and business cannot change';
 end if;
 new.updated_at=now();
 return new;
end $$;
revoke all on function red_dirt_office_private.protect_job_identity() from public, anon, authenticated;
create trigger office_job_identity before update on public.red_dirt_office_jobs for each row execute function red_dirt_office_private.protect_job_identity();

-- Existing Red Dirt owner policies remain intact. Add narrowly scoped shared Lyn document policies.
create policy office_lyn_documents_select on public.red_dirt_office_documents for select to authenticated using (
 (select auth.uid()) is not null and document->>'businessKey'='lyn_lilis' and (select lower(auth.jwt()->>'email')) in ('reddirtpropertyservicesar@gmail.com','lynandlilistidyhouse@gmail.com')
);
create policy office_lyn_documents_insert on public.red_dirt_office_documents for insert to authenticated with check (
 owner_id=(select auth.uid()) and document->>'businessKey'='lyn_lilis' and (select lower(auth.jwt()->>'email'))='lynandlilistidyhouse@gmail.com'
);
create policy office_lyn_documents_update on public.red_dirt_office_documents for update to authenticated using (
 (select auth.uid()) is not null and document->>'businessKey'='lyn_lilis' and (select lower(auth.jwt()->>'email')) in ('reddirtpropertyservicesar@gmail.com','lynandlilistidyhouse@gmail.com')
) with check (
 (select auth.uid()) is not null and document->>'businessKey'='lyn_lilis' and (select lower(auth.jwt()->>'email')) in ('reddirtpropertyservicesar@gmail.com','lynandlilistidyhouse@gmail.com')
);
create policy office_lyn_documents_delete on public.red_dirt_office_documents for delete to authenticated using (
 (select auth.uid()) is not null and document->>'businessKey'='lyn_lilis' and (select lower(auth.jwt()->>'email')) in ('reddirtpropertyservicesar@gmail.com','lynandlilistidyhouse@gmail.com')
);
create function red_dirt_office_private.protect_document_identity() returns trigger language plpgsql set search_path='' as $$
begin
 if new.id<>old.id or new.owner_id<>old.owner_id or coalesce(new.document->>'businessKey','red_dirt')<>coalesce(old.document->>'businessKey','red_dirt') then
  raise exception 'Document ownership and business cannot change';
 end if;
 return new;
end $$;
revoke all on function red_dirt_office_private.protect_document_identity() from public, anon, authenticated;
create trigger office_document_identity before update on public.red_dirt_office_documents for each row execute function red_dirt_office_private.protect_document_identity();
