-- holding_marks: a signed-in user's own one-letter mark per stock (P, R or TBD),
-- shown as a private column on the Paper Portfolio holdings table. Readable and
-- writable only by its owner; never shown to anyone else or when signed out.
create table if not exists public.holding_marks (
  user_id    uuid not null references auth.users(id) on delete cascade,
  symbol     text not null,
  mark       text not null check (mark in ('P','R','TBD')),
  updated_at timestamptz not null default now(),
  primary key (user_id, symbol)
);
alter table public.holding_marks enable row level security;
drop policy if exists holding_marks_owner on public.holding_marks;
create policy holding_marks_owner on public.holding_marks
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.holding_marks to authenticated;
revoke all on public.holding_marks from anon;
