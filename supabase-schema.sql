-- ALT CYBER CLUB: безопасное облачное хранилище состояния клуба
-- Выполнить один раз в Supabase Dashboard -> SQL Editor -> New query.
create table if not exists public.club_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.club_state enable row level security;

-- Удаляем старые политики с такими именами, чтобы скрипт можно было запускать повторно.
drop policy if exists "Users can read own club state" on public.club_state;
drop policy if exists "Users can insert own club state" on public.club_state;
drop policy if exists "Users can update own club state" on public.club_state;

create policy "Users can read own club state"
  on public.club_state for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own club state"
  on public.club_state for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own club state"
  on public.club_state for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.club_state to authenticated;
