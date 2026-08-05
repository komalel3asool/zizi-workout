-- Zizi's Workouts — run this once in the Supabase SQL Editor
-- (same project as weekly-planner; tables are prefixed workout_ so nothing collides)

create table if not exists public.workout_program (
  user_id uuid primary key references auth.users(id) on delete cascade,
  days jsonb not null default '[]'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.workout_logs (
  user_id uuid not null references auth.users(id) on delete cascade,
  date text not null,
  day_id text,
  exercises jsonb not null default '{}'::jsonb,
  completed boolean default false,
  updated_at timestamptz default now(),
  primary key (user_id, date)
);

alter table public.workout_program enable row level security;
alter table public.workout_logs enable row level security;

drop policy if exists "own program" on public.workout_program;
create policy "own program" on public.workout_program
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own logs" on public.workout_logs;
create policy "own logs" on public.workout_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Realtime (ignore errors if already added)
alter publication supabase_realtime add table public.workout_program;
alter publication supabase_realtime add table public.workout_logs;
