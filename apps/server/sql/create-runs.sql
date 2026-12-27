create table public.runs (
    run_id text primary key,
    result jsonb not null
);

alter table public.runs enable row level security;