create or replace function public.smack_content_command(
  p_actor uuid, p_id uuid, p_request uuid, p_expected integer, p_action text, p_payload jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.contentitems%rowtype; old_request public.command_content_audit%rowtype;
  command jsonb; result jsonb; at_time timestamptz; zone text; note text;
begin
  if not public.smack_content_actor(p_actor) then return jsonb_build_object('ok',false,'code','forbidden'); end if;
  if p_id is null or p_request is null or p_expected is null or p_expected < 0
    or p_action not in ('create','save','submit','approve','request_changes','revise','publish','schedule','cancel_schedule','archive')
    or jsonb_typeof(p_payload) is distinct from 'object' then return jsonb_build_object('ok',false,'code','invalid'); end if;
  command := jsonb_build_object('id',p_id,'expected',p_expected,'action',p_action,'payload',p_payload);
  perform pg_advisory_xact_lock(7101, hashtext(p_request::text));
  select * into old_request from public.command_content_audit where request_id = p_request;
  if found then
    if old_request.actor_id = p_actor and old_request.request = command then return old_request.result; end if;
    return jsonb_build_object('ok',false,'code','idempotency_conflict');
  end if;
  perform pg_advisory_xact_lock(7102, hashtext(p_id::text));
  select * into c from public.contentitems where id = p_id for update;
  if p_action = 'create' then
    if found or p_expected <> 0 then return jsonb_build_object('ok',false,'code','conflict'); end if;
  elsif not found then return jsonb_build_object('ok',false,'code','not_found');
  elsif c.version <> p_expected then return jsonb_build_object('ok',false,'code','conflict'); end if;

  if p_action in ('create','save') then
    if p_action = 'save' and c.status not in ('Draft','Changes requested') then return jsonb_build_object('ok',false,'code','transition'); end if;
    if exists(select 1 from (values ('title',200),('slug',120),('kind',30),('summary',1000),('body',100000),('destination',100),('brand',100)) as limits(k,n)
      where jsonb_typeof(p_payload->k) is distinct from 'string' or length(p_payload->>k) > n)
      or btrim(p_payload->>'title') = '' or p_payload->>'slug' !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
      or p_payload->>'kind' not in ('Blog','Article','Video','Guide','Campaign')
      or btrim(p_payload->>'brand') = '' or btrim(p_payload->>'destination') = ''
      or jsonb_typeof(p_payload->'evidence') is distinct from 'array'
      or jsonb_typeof(p_payload->'rightsConfirmed') is distinct from 'boolean'
      then return jsonb_build_object('ok',false,'code','invalid'); end if;
    if jsonb_array_length(p_payload->'evidence') > 30 or exists(select 1 from jsonb_array_elements(p_payload->'evidence') e
      where jsonb_typeof(e) <> 'string' or length(e#>>'{}') > 2000 or (e#>>'{}') !~ '^https://[^/[:space:]]+')
      then return jsonb_build_object('ok',false,'code','invalid'); end if;
    if p_action = 'create' then
      insert into public.contentitems(id,title,slug,kind,summary,body,status,destination,brand,owner,author_id,last_editor_id,version,revision,evidence,rights_confirmed)
      values(p_id,btrim(p_payload->>'title'),p_payload->>'slug',p_payload->>'kind',p_payload->>'summary',p_payload->>'body','Draft',p_payload->>'destination',p_payload->>'brand',
        (select name from public.profile where id=p_actor),p_actor,p_actor,1,1,p_payload->'evidence',(p_payload->>'rightsConfirmed')::boolean) returning * into c;
    else
      update public.contentitems set title=btrim(p_payload->>'title'),slug=p_payload->>'slug',kind=p_payload->>'kind',summary=p_payload->>'summary',body=p_payload->>'body',
        destination=p_payload->>'destination',brand=p_payload->>'brand',evidence=p_payload->'evidence',rights_confirmed=(p_payload->>'rightsConfirmed')::boolean,
        author_id=coalesce(author_id,p_actor),last_editor_id=p_actor,revision=revision+1,version=version+1,status='Draft',updated_at=clock_timestamp()
      where id=p_id returning * into c;
    end if;
    insert into public.command_content_versions(content_id,revision,snapshot,editor_id) values(p_id,c.revision,to_jsonb(c),p_actor);
  else
    note := btrim(coalesce(p_payload->>'note',''));
    if length(note)>4000 then return jsonb_build_object('ok',false,'code','invalid'); end if;
    if p_action = 'submit' then
      if c.status not in ('Draft','Changes requested') or c.last_editor_id is null then return jsonb_build_object('ok',false,'code','transition'); end if;
      if btrim(coalesce(c.body,'')) = '' or not c.rights_confirmed or jsonb_array_length(c.evidence)=0 then return jsonb_build_object('ok',false,'code','evidence'); end if;
      c.status := 'In review';
    elsif p_action in ('approve','request_changes') then
      if c.status <> 'In review' then return jsonb_build_object('ok',false,'code','transition'); end if;
      if p_actor = c.author_id or p_actor = c.last_editor_id then return jsonb_build_object('ok',false,'code','independent_review'); end if;
      if note = '' then return jsonb_build_object('ok',false,'code','review_note'); end if;
      if p_action='approve' and (p_payload->'evidenceChecked' is distinct from 'true'::jsonb or p_payload->'rightsChecked' is distinct from 'true'::jsonb)
        then return jsonb_build_object('ok',false,'code','review_checklist'); end if;
      insert into public.command_content_reviews(content_id,revision,reviewer_id,decision,note) values(p_id,c.revision,p_actor,p_action,note);
      c.status := case when p_action='approve' then 'Approved' else 'Changes requested' end;
    elsif p_action = 'revise' then
      if c.status not in ('Published','Approved','Archived','In review') then return jsonb_build_object('ok',false,'code','transition'); end if;
      c.status := 'Draft'; c.revision := c.revision+1; c.last_editor_id := p_actor; c.author_id := coalesce(c.author_id,p_actor);
    elsif p_action in ('publish','schedule') then
      if c.status <> 'Approved' or not exists(select 1 from public.command_content_reviews where content_id=p_id and revision=c.revision and decision='approve')
        then return jsonb_build_object('ok',false,'code','approval'); end if;
      if c.destination <> 'Website' or c.kind not in ('Blog','Article') then return jsonb_build_object('ok',false,'code','destination'); end if;
      perform pg_advisory_xact_lock(7103,hashtext(c.slug));
      if exists(select 1 from public.contentitems other join public.command_content_versions v on v.content_id=other.id and v.revision=other.published_revision
        where other.id<>p_id and v.snapshot->>'slug'=c.slug) then return jsonb_build_object('ok',false,'code','slug_conflict'); end if;
      if p_action='publish' then
        c.status := 'Published'; c.published_revision := c.revision; c.published_at := clock_timestamp();
        insert into public.command_publication_jobs(content_id,revision,run_at,timezone,status,completed_at,created_by)
          values(p_id,c.revision,c.published_at,'UTC','completed',c.published_at,p_actor);
      else
        begin at_time := (p_payload->>'scheduledAt')::timestamptz;
        exception when others then return jsonb_build_object('ok',false,'code','schedule'); end;
        zone := p_payload->>'timezone';
        if at_time is null or at_time <= now() or at_time > now()+interval '2 years'
          or not exists(select 1 from pg_catalog.pg_timezone_names where name=zone) then return jsonb_build_object('ok',false,'code','schedule'); end if;
        perform pg_advisory_xact_lock(7104,hashtext(at_time::text));
        if exists(select 1 from public.command_publication_jobs where status='pending' and run_at=at_time)
          then return jsonb_build_object('ok',false,'code','schedule_conflict'); end if;
        insert into public.command_publication_jobs(content_id,revision,run_at,timezone,status,created_by) values(p_id,c.revision,at_time,zone,'pending',p_actor);
        c.status := 'Scheduled'; c.scheduled_at := at_time; c.schedule_timezone := zone;
      end if;
    elsif p_action='cancel_schedule' then
      if c.status<>'Scheduled' then return jsonb_build_object('ok',false,'code','transition'); end if;
      update public.command_publication_jobs set status='cancelled' where content_id=p_id and status='pending';
      c.status := 'Approved'; c.scheduled_at := null; c.schedule_timezone := null;
    elsif p_action='archive' then
      if c.status='Archived' then return jsonb_build_object('ok',false,'code','transition'); end if;
      if note='' then return jsonb_build_object('ok',false,'code','review_note'); end if;
      update public.command_publication_jobs set status='cancelled' where content_id=p_id and status='pending';
      c.status := 'Archived'; c.published_revision := null; c.scheduled_at := null; c.schedule_timezone := null;
    end if;
    update public.contentitems set status=c.status,revision=c.revision,last_editor_id=c.last_editor_id,author_id=c.author_id,
      published_revision=c.published_revision,published_at=c.published_at,scheduled_at=c.scheduled_at,schedule_timezone=c.schedule_timezone,
      version=version+1,updated_at=clock_timestamp() where id=p_id returning * into c;
    if p_action='revise' then insert into public.command_content_versions(content_id,revision,snapshot,editor_id) values(p_id,c.revision,to_jsonb(c),p_actor); end if;
  end if;
  result := jsonb_build_object('ok',true,'item',to_jsonb(c));
  insert into public.command_content_audit(request_id,content_id,actor_id,action,request,result) values(p_request,p_id,p_actor,p_action,command,result);
  return result;
end;
$$;
revoke all on function public.smack_content_command(uuid,uuid,uuid,integer,text,jsonb) from public, anon, authenticated;
grant execute on function public.smack_content_command(uuid,uuid,uuid,integer,text,jsonb) to service_role;
