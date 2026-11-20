-- ─────────────────────────────────────────────────────────────────────────
-- JOBHACKATHON — registration tables
-- ─────────────────────────────────────────────────────────────────────────
-- Run this in the Supabase SQL editor (or psql) once.
-- Safe to re-run: every statement is IF NOT EXISTS / OR REPLACE.
--
-- Three audiences, three tables. They are kept separate rather than one
-- polymorphic table because the fields genuinely differ and because a
-- company row and a student row have very different privacy weight.
-- ─────────────────────────────────────────────────────────────────────────

-- ═══ participants ════════════════════════════════════════════════════════

create table if not exists public.jobhackathon_participants (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),

  -- identity
  name              text not null,
  email             text not null,
  phone             text,

  -- context
  current_status    text,            -- Student / Working professional / ...
  organisation      text,            -- college or company
  location          text,

  -- proof of work
  github            text,
  linkedin          text,
  portfolio         text,

  -- fit
  skills            text[] default '{}',
  ai_experience     text,            -- exploring | building | production
  track             text,            -- agents | rag | devtools | careers
  team_preference   text,            -- solo | team | looking
  team_name         text,
  team_size         int,

  -- housekeeping
  notes             text,
  consent           boolean not null default false,
  source            text,            -- utm / referrer, if present
  user_agent        text
);

create unique index if not exists jobhackathon_participants_email_key
  on public.jobhackathon_participants (lower(email));

create index if not exists jobhackathon_participants_created_idx
  on public.jobhackathon_participants (created_at desc);

create index if not exists jobhackathon_participants_track_idx
  on public.jobhackathon_participants (track);

-- ═══ companies ═══════════════════════════════════════════════════════════

create table if not exists public.jobhackathon_companies (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),

  company_name       text not null,
  website            text,

  contact_name       text not null,
  work_email         text not null,
  contact_role       text,
  phone              text,

  hiring_areas       text[] default '{}',
  ai_roles           text,
  team_size          text,

  wants_hiring       boolean not null default false,
  wants_challenge    boolean not null default false,
  wants_sponsorship  boolean not null default false,

  challenge_idea     text,
  notes              text,
  consent            boolean not null default false,
  source             text,
  user_agent         text
);

create unique index if not exists jobhackathon_companies_email_key
  on public.jobhackathon_companies (lower(work_email));

create index if not exists jobhackathon_companies_created_idx
  on public.jobhackathon_companies (created_at desc);

-- ═══ sponsors ════════════════════════════════════════════════════════════

create table if not exists public.jobhackathon_sponsors (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),

  company_name       text not null,
  website            text,

  contact_name       text not null,
  work_email         text not null,
  contact_role       text,
  phone              text,

  partnership_types  text[] default '{}',   -- hiring | challenge | technology | ...
  budget_range       text,                  -- optional, volunteered only
  technology_offer   text,
  requirements       text,

  notes              text,
  consent            boolean not null default false,
  source             text,
  user_agent         text
);

create unique index if not exists jobhackathon_sponsors_email_key
  on public.jobhackathon_sponsors (lower(work_email));

create index if not exists jobhackathon_sponsors_created_idx
  on public.jobhackathon_sponsors (created_at desc);

-- ═══ row level security ══════════════════════════════════════════════════
-- Writes go through the API route using the service-role key, which bypasses
-- RLS. Enabling RLS with no public policy means the anon key can neither read
-- nor write these tables directly — registrations are not publicly listable.

alter table public.jobhackathon_participants enable row level security;
alter table public.jobhackathon_companies    enable row level security;
alter table public.jobhackathon_sponsors     enable row level security;

-- ═══ convenience view for the admin dashboard ════════════════════════════

create or replace view public.jobhackathon_signups as
  select 'participant' as kind, id, created_at, name as who, email as contact,
         organisation as org, track as detail
    from public.jobhackathon_participants
  union all
  select 'company', id, created_at, contact_name, work_email,
         company_name, array_to_string(hiring_areas, ', ')
    from public.jobhackathon_companies
  union all
  select 'sponsor', id, created_at, contact_name, work_email,
         company_name, array_to_string(partnership_types, ', ')
    from public.jobhackathon_sponsors;
