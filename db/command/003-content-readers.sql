create or replace function public.smack_content_list(p_actor uuid, p_offset integer default 0, p_status text default '', p_kind text default '', p_query text default '', p_live boolean default false)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare items jsonb; total integer; counts jsonb;
begin
  if not public.smack_content_actor(p_actor) then return jsonb_build_object('ok',false,'code','forbidden'); end if;
  if p_offset<0 or length(p_query)>200 then return jsonb_build_object('ok',false,'code','invalid'); end if;
  with matching as (select * from public.contentitems c where (p_status='' or c.status=p_status)
    and (p_kind='' or (p_kind='blogs' and c.kind in ('Blog','Article')) or c.kind=p_kind)
    and (not p_live or c.published_revision is not null)
    and (p_query='' or strpos(lower(coalesce(c.title,'') || ' ' || coalesce(c.owner,'') || ' ' || coalesce(c.summary,'')),lower(p_query))>0))
  select (select count(*)::integer from matching),coalesce((select jsonb_agg(to_jsonb(page) order by updated_at desc,id) from
    (select * from matching order by updated_at desc,id limit 25 offset p_offset) page),'[]') into total,items;
  select coalesce(jsonb_object_agg(status,n),'{}') into counts from (select coalesce(status,'Draft') as status,count(*) as n from public.contentitems group by coalesce(status,'Draft')) totals;
  return jsonb_build_object('ok',true,'items',items,'total',total,'counts',counts,'hasMore',total>p_offset+25);
end;
$$;
revoke all on function public.smack_content_list(uuid,integer,text,text,text,boolean) from public, anon, authenticated;
grant execute on function public.smack_content_list(uuid,integer,text,text,text,boolean) to service_role;

create or replace function public.smack_content_read(p_actor uuid, p_id uuid, p_revision integer default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare c public.contentitems%rowtype; versions jsonb; reviews jsonb; audit jsonb; jobs jsonb; historical jsonb;
begin
  if not public.smack_content_actor(p_actor) then return jsonb_build_object('ok',false,'code','forbidden'); end if;
  select * into c from public.contentitems where id=p_id;
  if not found then return jsonb_build_object('ok',false,'code','not_found'); end if;
  select coalesce(jsonb_agg(to_jsonb(v)),'[]') into versions from (
    select revision, editor_id, created_at, snapshot->>'title' as title from public.command_content_versions where content_id=p_id order by revision desc limit 50
  ) v;
  select coalesce(jsonb_agg(to_jsonb(r)),'[]') into reviews from (
    select id,revision,reviewer_id,decision,note,created_at from public.command_content_reviews where content_id=p_id order by created_at desc limit 50
  ) r;
  select coalesce(jsonb_agg(to_jsonb(a)),'[]') into audit from (
    select request_id,actor_id,action,created_at,request->'payload'->>'note' as note from public.command_content_audit where content_id=p_id order by created_at desc limit 50
  ) a;
  select coalesce(jsonb_agg(to_jsonb(j)),'[]') into jobs from (
    select id,revision,run_at,timezone,status,error,completed_at from public.command_publication_jobs where content_id=p_id order by created_at desc limit 50
  ) j;
  if p_revision is not null then
    select snapshot into historical from public.command_content_versions where content_id=p_id and revision=p_revision;
    if not found then return jsonb_build_object('ok',false,'code','not_found'); end if;
  end if;
  return jsonb_build_object('ok',true,'item',to_jsonb(c),'versions',versions,'reviews',reviews,'audit',audit,'jobs',jobs,'historical',historical);
end;
$$;
revoke all on function public.smack_content_read(uuid,uuid,integer) from public, anon, authenticated;
grant execute on function public.smack_content_read(uuid,uuid,integer) to service_role;

create or replace function public.smack_content_public(p_offset integer default 0)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('ok',true,'items',coalesce(jsonb_agg(item order by published_at desc,id),'[]'),'hasMore',
    (select count(*) > greatest(p_offset,0)+20 from public.contentitems c join public.command_content_versions v on v.content_id=c.id and v.revision=c.published_revision
      where v.snapshot->>'kind' in ('Blog','Article') and v.snapshot->>'destination'='Website'))
  from (select c.id,c.published_at,jsonb_build_object('id',c.id,'title',v.snapshot->>'title','slug',v.snapshot->>'slug','kind',v.snapshot->>'kind',
    'summary',v.snapshot->>'summary','body',v.snapshot->>'body','brand',v.snapshot->>'brand','created',c.published_at::date,'status','Published','destination','Website') as item
    from public.contentitems c join public.command_content_versions v on v.content_id=c.id and v.revision=c.published_revision
    where v.snapshot->>'kind' in ('Blog','Article') and v.snapshot->>'destination'='Website'
    order by c.published_at desc,c.id limit 20 offset greatest(p_offset,0)) published;
$$;
revoke all on function public.smack_content_public(integer) from public, anon, authenticated;
grant execute on function public.smack_content_public(integer) to service_role;

create or replace function public.smack_content_run_due() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare candidate record; job public.command_publication_jobs%rowtype; c public.contentitems%rowtype; failure text; completed integer:=0; failed integer:=0;
begin
  for candidate in select id,content_id from public.command_publication_jobs where status='pending' and run_at<=now() order by run_at limit 50 loop
    select * into c from public.contentitems where id=candidate.content_id for update skip locked;
    if not found then continue; end if;
    select * into job from public.command_publication_jobs where id=candidate.id and status='pending' for update skip locked;
    if not found then continue; end if;
    failure:=null;
    if c.status<>'Scheduled' or c.revision<>job.revision then failure:='The scheduled revision is no longer current.';
    elsif not public.smack_content_actor(job.created_by) then failure:='The scheduling administrator no longer has content access.';
    elsif not exists(select 1 from public.command_content_reviews r where r.content_id=c.id and r.revision=c.revision and r.decision='approve') then failure:='This revision has no approval.';
    elsif c.destination<>'Website' or c.kind not in ('Blog','Article') then failure:='This destination is not connected.';
    end if;
    perform pg_advisory_xact_lock(7103,hashtext(c.slug));
    if failure is null and exists(select 1 from public.contentitems other join public.command_content_versions v on v.content_id=other.id and v.revision=other.published_revision
      where other.id<>c.id and v.snapshot->>'slug'=c.slug) then failure:='Another published article uses this slug.'; end if;
    if failure is null then
      update public.contentitems set status='Published',published_revision=revision,published_at=clock_timestamp(),scheduled_at=null,schedule_timezone=null,version=version+1,updated_at=clock_timestamp() where id=c.id returning * into c;
      update public.command_publication_jobs set status='completed',completed_at=clock_timestamp() where id=job.id;
      completed:=completed+1;
    else
      update public.command_publication_jobs set status='failed',error=failure,completed_at=clock_timestamp() where id=job.id;
      update public.contentitems set status=case when status='Scheduled' then 'Approved' else status end,scheduled_at=null,schedule_timezone=null,version=version+1,updated_at=clock_timestamp() where id=c.id returning * into c;
      failed:=failed+1;
    end if;
    insert into public.command_content_audit(request_id,content_id,actor_id,action,request,result)
      values(gen_random_uuid(),c.id,null,case when failure is null then 'scheduled_publish' else 'publication_failed' end,
        jsonb_build_object('job',job.id),jsonb_build_object('ok',failure is null,'error',failure,'version',c.version));
  end loop;
  return jsonb_build_object('ok',true,'completed',completed,'failed',failed);
end;
$$;
revoke all on function public.smack_content_run_due() from public, anon, authenticated;
grant execute on function public.smack_content_run_due() to service_role;
-- Audit and revision history can be written only inside the definer functions above.
revoke all on public.command_content_versions, public.command_content_reviews, public.command_content_audit, public.command_publication_jobs from service_role;
notify pgrst, 'reload schema';
