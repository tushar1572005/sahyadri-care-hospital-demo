-- =============================================================================
-- Sahyadri Care Hospital Demo — Supabase PostgreSQL Schema
-- Aligned with Maharashtra Clinical Establishments Bill, 2026 (Clause 11 & 13)
-- Follow Supabase best practices: RLS enabled on all exposed tables,
-- explicit TO roles, WITH CHECK on UPDATE, app_metadata-based role checks,
-- numeric(10,2) for INR amounts, and proper FK indexes.
-- =============================================================================

-- 1. Hospital Settings (single-row config; easy to rebrand for client demos)
create table if not exists public.hospital_settings (
  id integer primary key default 1 check (id = 1),
  name_en text not null,
  name_mr text not null,
  name_hi text not null,
  tagline_en text not null,
  tagline_mr text not null,
  tagline_hi text not null,
  bed_count integer not null default 50,
  category_label text not null default 'Category IV (31–100 Beds)',
  registration_no text not null,
  address_en text not null,
  address_mr text not null,
  address_hi text not null,
  city text not null,
  phone text not null,
  emergency_phone text not null,
  whatsapp_number text not null,
  email text not null,
  opd_hours_en text not null,
  opd_hours_mr text not null,
  opd_hours_hi text not null,
  visiting_hours_en text not null,
  grievance_officer_name text not null,
  grievance_officer_phone text not null,
  rates_effective_date date not null default current_date,
  updated_at timestamptz not null default now()
);

-- 2. Staff Profiles (display info; authorization reads raw_app_meta_data role)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null check (role in ('editor', 'admin')) default 'editor',
  created_at timestamptz not null default now()
);

-- 3. Departments
create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_mr text not null,
  name_hi text not null,
  description_en text not null default '',
  description_mr text not null default '',
  description_hi text not null default '',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Rates & Charges (Single record = 3 languages + 1 approved price)
create table if not exists public.rates (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments (id) on delete restrict,
  code text not null unique,
  name_en text not null,
  name_mr text not null,
  name_hi text not null,
  unit_en text not null default 'Per Service',
  unit_mr text not null default 'प्रति सेवा',
  unit_hi text not null default 'प्रति सेवा',
  price_inr numeric(10, 2) not null check (price_inr >= 0),
  status text not null check (status in ('draft', 'pending', 'published', 'archived')) default 'draft',
  effective_date date not null default current_date,
  updated_by uuid references auth.users (id) on delete set null,
  updated_by_name text not null default 'Staff',
  approved_by uuid references auth.users (id) on delete set null,
  approved_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_rates_department_id on public.rates (department_id);
create index if not exists idx_rates_status on public.rates (status);

-- 5. Doctors Directory
create table if not exists public.doctors (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments (id) on delete restrict,
  name text not null,
  designation_en text not null,
  designation_mr text not null,
  designation_hi text not null,
  qualification text not null,
  registration_no text not null,
  timings_en text not null,
  timings_mr text not null,
  timings_hi text not null,
  experience_years integer not null default 5,
  languages text[] not null default array['English', 'Marathi', 'Hindi'],
  initials text not null default 'DR',
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_doctors_department_id on public.doctors (department_id);

-- 6. Rate Change Audit Log (append-only trail)
create table if not exists public.rate_change_logs (
  id uuid primary key default gen_random_uuid(),
  rate_id uuid references public.rates (id) on delete set null,
  rate_name_en text not null,
  action text not null check (action in ('created', 'edited', 'submitted', 'published', 'archived', 'restored')),
  changed_by uuid references auth.users (id) on delete set null,
  changed_by_name text not null,
  changed_by_role text not null check (changed_by_role in ('editor', 'admin')),
  old_price numeric(10, 2),
  new_price numeric(10, 2),
  old_status text,
  new_status text,
  note text,
  changed_at timestamptz not null default now()
);

create index if not exists idx_rate_change_logs_rate_id on public.rate_change_logs (rate_id);
create index if not exists idx_rate_change_logs_changed_at on public.rate_change_logs (changed_at desc);

-- =============================================================================
-- Row Level Security (RLS)
-- Authorization uses auth.jwt() -> 'app_metadata' ->> 'role' (admin-controlled,
-- never user-editable user_metadata).
-- Assign roles via Supabase Dashboard / Admin API:
--   raw_app_meta_data = '{"role": "admin"}'::jsonb  OR  '{"role": "editor"}'::jsonb
-- =============================================================================

alter table public.hospital_settings enable row level security;
alter table public.profiles enable row level security;
alter table public.departments enable row level security;
alter table public.rates enable row level security;
alter table public.doctors enable row level security;
alter table public.rate_change_logs enable row level security;

-- Data API explicit grants
grant select on public.hospital_settings, public.departments, public.doctors to anon, authenticated;
grant select on public.rates to anon, authenticated;
grant insert, update on public.rates to authenticated;
grant insert, update on public.doctors, public.hospital_settings, public.departments to authenticated;
grant select, insert on public.rate_change_logs to authenticated;
grant select on public.profiles to authenticated;

-- hospital_settings policies
create policy "Public can read hospital settings"
  on public.hospital_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can update hospital settings"
  on public.hospital_settings for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- profiles policies
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- departments policies
create policy "Public can read active departments"
  on public.departments for select
  to anon, authenticated
  using (is_active = true);

create policy "Staff can read all departments"
  on public.departments for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('editor', 'admin'));

create policy "Admins can manage departments"
  on public.departments for all
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- rates policies
create policy "Public can read published rates"
  on public.rates for select
  to anon
  using (status = 'published');

create policy "Authenticated users read published or staff reads all rates"
  on public.rates for select
  to authenticated
  using (
    status = 'published'
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('editor', 'admin')
  );

create policy "Editors can insert draft or pending rates"
  on public.rates for insert
  to authenticated
  with check (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
    or (
      ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'editor'
      and status in ('draft', 'pending')
    )
  );

create policy "Editors can update draft or pending rates"
  on public.rates for update
  to authenticated
  using (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'editor'
    and status in ('draft', 'pending')
  )
  with check (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'editor'
    and status in ('draft', 'pending')
  );

create policy "Admins can update any rate"
  on public.rates for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- doctors policies
create policy "Public can read active doctors"
  on public.doctors for select
  to anon, authenticated
  using (is_active = true);

create policy "Admins can manage doctors"
  on public.doctors for all
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- rate_change_logs policies (append-only for staff)
create policy "Staff can read audit logs"
  on public.rate_change_logs for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('editor', 'admin'));

create policy "Staff can insert audit logs for self"
  on public.rate_change_logs for insert
  to authenticated
  with check (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('editor', 'admin')
    and (select auth.uid()) = changed_by
  );

-- updated_at helper trigger (SECURITY INVOKER)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_rates_updated_at on public.rates;
create trigger trg_rates_updated_at
  before update on public.rates
  for each row execute function public.set_updated_at();

drop trigger if exists trg_settings_updated_at on public.hospital_settings;
create trigger trg_settings_updated_at
  before update on public.hospital_settings
  for each row execute function public.set_updated_at();
