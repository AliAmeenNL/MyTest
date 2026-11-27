-- Run once in a NEW Supabase project.
create table public.friends (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 full_name text not null check (char_length(btrim(full_name)) between 1 and 150),
 email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 address text not null check (char_length(btrim(address)) between 1 and 500),
 phone text not null check (char_length(btrim(phone)) between 1 and 50)
);
alter table public.friends enable row level security;
revoke all on public.friends from public, anon, authenticated;
grant insert (full_name,email,address,phone) on public.friends to anon;
create policy "Public submission only" on public.friends for insert to anon with check (true);
-- Owner manages rows through private Supabase dashboard. Visitors cannot read, modify or delete rows.