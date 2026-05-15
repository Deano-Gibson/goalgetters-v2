create extension if not exists "pgcrypto";

create type public.team_role as enum ('owner', 'coach', 'assistant_coach', 'player');
create type public.membership_status as enum ('active', 'invited', 'inactive', 'removed');
create type public.event_category as enum ('match', 'training', 'meeting', 'other');
create type public.event_style as enum ('home', 'away', 'neutral');
create type public.rsvp_status as enum ('available', 'unavailable', 'maybe', 'pending');
create type public.attendance_status as enum ('present', 'absent', 'late', 'excused');
create type public.lineup_slot_role as enum ('goalkeeper', 'defender', 'midfielder', 'forward', 'substitute');
create type public.match_event_type as enum ('goal', 'assist', 'yellow_card', 'red_card', 'substitution', 'injury', 'other');
create type public.sync_action_type as enum (
  'RSVP_UPDATED',
  'LINEUP_SAVED',
  'MATCH_EVENT_CREATED',
  'MATCH_EVENT_CORRECTED',
  'MATCH_EVENT_DELETED',
  'ATTENDANCE_MARKED'
);

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by_user_id uuid not null references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.team_memberships (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role public.team_role not null,
  status public.membership_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (team_id, user_id)
);

create table public.team_invites (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  code text not null unique,
  role public.team_role not null default 'player',
  created_by_user_id uuid not null references public.users(id),
  expires_at timestamptz,
  redeemed_by_user_id uuid references public.users(id),
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.seasons (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  name text not null,
  starts_on date,
  ends_on date,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.players (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid references public.users(id),
  display_name text not null,
  squad_number integer,
  preferred_position text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.player_profiles (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null unique references public.players(id) on delete cascade,
  date_of_birth date,
  guardian_contact jsonb not null default '{}'::jsonb,
  medical_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  season_id uuid references public.seasons(id),
  category public.event_category not null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  created_by_user_id uuid not null references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.match_details (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null unique references public.events(id) on delete cascade,
  opponent text,
  style public.event_style,
  home_score integer,
  away_score integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  user_id uuid references public.users(id),
  status public.rsvp_status not null default 'pending',
  note text,
  client_updated_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (event_id, player_id)
);

create table public.event_attendance (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  status public.attendance_status not null,
  marked_by_user_id uuid not null references public.users(id),
  marked_at timestamptz not null default now(),
  unique (event_id, player_id)
);

create table public.lineups (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null unique references public.events(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  formation text not null,
  version integer not null default 1,
  saved_by_user_id uuid not null references public.users(id),
  saved_at timestamptz not null default now()
);

create table public.lineup_slots (
  id uuid primary key default gen_random_uuid(),
  lineup_id uuid not null references public.lineups(id) on delete cascade,
  slot_index integer not null,
  role public.lineup_slot_role not null,
  player_id uuid references public.players(id),
  label text,
  unique (lineup_id, slot_index)
);

create table public.match_events (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  player_id uuid references public.players(id),
  type public.match_event_type not null,
  minute integer,
  metadata jsonb not null default '{}'::jsonb,
  local_client_id text not null,
  client_created_at timestamptz not null,
  server_created_at timestamptz not null default now(),
  created_by_user_id uuid not null references public.users(id),
  deleted_at timestamptz,
  correction_of_event_id uuid references public.match_events(id),
  unique (event_id, created_by_user_id, local_client_id)
);

create table public.player_stat_snapshots (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  season_id uuid references public.seasons(id),
  stats jsonb not null default '{}'::jsonb,
  computed_at timestamptz not null default now(),
  unique (team_id, player_id, season_id)
);

create table public.team_stat_snapshots (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  season_id uuid references public.seasons(id),
  stats jsonb not null default '{}'::jsonb,
  computed_at timestamptz not null default now(),
  unique (team_id, season_id)
);

create table public.sync_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  device_key text not null,
  platform text,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, device_key)
);

create table public.sync_batches (
  id uuid primary key default gen_random_uuid(),
  device_id uuid references public.sync_devices(id),
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.users(id),
  action_count integer not null default 0,
  status text not null default 'accepted',
  received_at timestamptz not null default now(),
  result jsonb not null default '{}'::jsonb
);

alter table public.users enable row level security;
alter table public.teams enable row level security;
alter table public.team_memberships enable row level security;
alter table public.team_invites enable row level security;
alter table public.seasons enable row level security;
alter table public.players enable row level security;
alter table public.player_profiles enable row level security;
alter table public.events enable row level security;
alter table public.match_details enable row level security;
alter table public.event_rsvps enable row level security;
alter table public.event_attendance enable row level security;
alter table public.lineups enable row level security;
alter table public.lineup_slots enable row level security;
alter table public.match_events enable row level security;
alter table public.player_stat_snapshots enable row level security;
alter table public.team_stat_snapshots enable row level security;
alter table public.sync_devices enable row level security;
alter table public.sync_batches enable row level security;
