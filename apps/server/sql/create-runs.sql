create table public.runs (
    run_id text primary key,
    report_id text not null,
    persona_id text not null,
    status text not null,
    created_at timestamptz not null default now(),
    result jsonb not null
);

alter table public.runs enable row level security;

grant select, insert, update on table public.runs to service_role;