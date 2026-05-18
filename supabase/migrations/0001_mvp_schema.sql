-- Fitt MVP schema from docs/SCHEMA.md
create table if not exists public.clothing_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users not null,
  photo_url text not null,
  processed_url text not null,
  item_type text not null,
  category text not null check (category in ('top','bottom','outerwear','shoes','accessory')),
  primary_color text not null,
  secondary_color text,
  formality int2 not null check (formality between 1 and 5),
  season text[] not null default '{}',
  occasions text[] not null default '{}',
  fit_status text check (fit_status in ('fits','tight','oversized')),
  brand text,
  active boolean not null default true,
  wear_count int4 not null default 0,
  last_worn_at timestamptz,
  ai_raw jsonb not null default '{}'::jsonb
);

create table if not exists public.outfits (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users not null,
  item_ids uuid[] not null,
  occasion text not null,
  weather_snapshot jsonb not null,
  mood text not null,
  ai_reasoning text not null,
  generated_at timestamptz not null default now()
);

create table if not exists public.wear_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users not null,
  outfit_id uuid references public.outfits,
  item_ids uuid[] not null,
  worn_on date not null default current_date,
  notes text
);

create table if not exists public.packing_lists (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users not null,
  destination text not null,
  trip_start date not null,
  trip_end date not null,
  weather_forecast jsonb not null default '{}'::jsonb,
  item_ids uuid[] not null default '{}',
  nights int2 not null,
  generated_at timestamptz not null default now()
);

alter table public.clothing_items enable row level security;
alter table public.outfits enable row level security;
alter table public.wear_log enable row level security;
alter table public.packing_lists enable row level security;

create policy "Users manage own clothing" on public.clothing_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own outfits" on public.outfits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own wear log" on public.wear_log for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own packing lists" on public.packing_lists for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
