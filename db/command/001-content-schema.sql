-- Apply through 3Edit owned_db only. Existing content is preserved.
alter table public.contentitems
  add column if not exists version integer not null default 0,
  add column if not exists revision integer not null default 0,
  add column if not exists author_id uuid,
  add column if not exists last_editor_id uuid,
  add column if not exists evidence jsonb not null default '[]',
  add column if not exists rights_confirmed boolean not null default false,
  add column if not exists published_revision integer,
  add column if not exists published_at timestamptz,
  add column if not exists scheduled_at timestamptz,
  add column if not exists schedule_timezone text;

create table if not exists public.command_content_versions (
  content_id uuid not null references public.contentitems(id),
  revision integer not null check (revision > 0),
  snapshot jsonb not null,
  editor_id uuid,
  created_at timestamptz not null default now(),
  primary key (content_id, revision)
);
create table if not exists public.command_content_reviews (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.contentitems(id),
  revision integer not null,
  reviewer_id uuid not null,
  decision text not null check (decision in ('approve', 'request_changes')),
  note text not null,
  created_at timestamptz not null default now(),
  foreign key (content_id, revision) references public.command_content_versions(content_id, revision)
);
create table if not exists public.command_content_audit (
  request_id uuid primary key,
  content_id uuid not null references public.contentitems(id),
  actor_id uuid,
  action text not null,
  request jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.command_publication_jobs (
  id uuid primary key default gen_random_uuid(),
  content_id uuid not null references public.contentitems(id),
  revision integer not null,
  run_at timestamptz not null,
  timezone text not null,
  status text not null check (status in ('pending', 'completed', 'cancelled', 'failed')),
  error text,
  completed_at timestamptz,
  created_by uuid not null,
  created_at timestamptz not null default now(),
  foreign key (content_id, revision) references public.command_content_versions(content_id, revision)
);
create unique index if not exists command_one_pending_publication on public.command_publication_jobs(content_id) where status = 'pending';
create index if not exists command_due_publications on public.command_publication_jobs(run_at) where status = 'pending';
create index if not exists command_content_review_history on public.command_content_reviews(content_id, created_at desc);
create index if not exists command_content_audit_history on public.command_content_audit(content_id, created_at desc);

-- Pin legacy published text before the new editor allows any further revisions.
insert into public.command_content_versions(content_id, revision, snapshot)
select id, 1, to_jsonb(c) from public.contentitems c where revision = 0
on conflict do nothing;
update public.contentitems set revision = 1, version = 1,
  published_revision = case when status = 'Published' then 1 else null end,
  published_at = case when status = 'Published' then coalesce(updated_at, created_at, now()) else null end
where revision = 0;

alter table public.command_content_versions enable row level security;
alter table public.command_content_reviews enable row level security;
alter table public.command_content_audit enable row level security;
alter table public.command_publication_jobs enable row level security;
-- Only verified server routes can reach these records. Public content uses an allowlisted reader.
revoke all on public.command_content_versions, public.command_content_reviews, public.command_content_audit, public.command_publication_jobs from public, anon, authenticated;
revoke all on public.contentitems from anon, authenticated;
grant select on public.contentitems to service_role;

create or replace function public.smack_content_actor(p_actor uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.profile where id = p_actor and role = 'admin'
    and (status is null or status in ('', 'active'))
    and (staff_permissions is null or staff_permissions = '{}'::jsonb or staff_permissions @> '{"content":true}'::jsonb));
$$;
revoke all on function public.smack_content_actor(uuid) from public, anon, authenticated;
grant execute on function public.smack_content_actor(uuid) to service_role;
