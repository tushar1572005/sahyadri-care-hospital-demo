# Sahyadri Care Hospital — Demo Multi-Specialty Hospital Website

An interactive, mobile-first demo website for a medium-sized (50-bed / Category IV) hospital in Maharashtra, designed around the **transparency features of the Maharashtra Clinical Establishments Bill, 2026 (Clause 11 & 13)**.

> **Demo Disclaimer:** All hospital details, doctor profiles, registration numbers, and rates in this repository are **sample demo data only**. This template does not constitute legal compliance certification; always verify final Maharashtra Gazette notifications and Rules before live hospital deployment.

## Features

### Public Pages (Trilingual: English | मराठी | हिन्दी)
- **`/` Home** — Hero, emergency strip, KPI stats, transparency pillars, quick rates preview, departments, doctors & cashless TPA list.
- **`/rates` Trilingual Rate Card ★** — Instant search, department filter, single approved ₹ price across all 3 languages, *"Last Updated"* timestamp, WhatsApp enquiry button per service, and **1-click Print / Save PDF Notice Board** CSS.
- **`/doctors` Doctors Directory** — Verified qualifications, registration numbers, OPD schedules, department filter & WhatsApp enquiry button.
- **`/services` Departments & Facilities** — Core services, ICU, ambulance, pharmacy & TPA partners.
- **`/patient-info` Charter of Patients' Rights** — 11-point trilingual Patients' Rights Charter, itemized billing policy, grievance officer contact, privacy notice & emergency disclaimer.
- **`/about` About Hospital** — Registration certificate number, bed capacity & care commitment.
- **`/contact` Contact & Directions** — Embedded Google Map, timings, numbers, WhatsApp enquiry CTA & minimal enquiry form (no medical report uploads).

### Protected Staff Admin Panel (`/admin`)
- **`/admin/login`** — 1-click **Demo Admin** & **Demo Editor** access out-of-the-box (or real Supabase Auth when env vars are set).
- **`/admin`** — Dashboard KPIs, Pending Approvals queue & recent change history.
- **`/admin/rates`** — Side-by-side `English / मराठी / हिन्दी / Single ₹ Price` editor with **`Draft → Pending Approval → Published → Archived`** workflow enforcing Editor vs. Admin roles.
- **`/admin/doctors`** — Add/edit/hide doctor profiles (Admin only).
- **`/admin/history`** — Append-only audit log (*who changed what, old → new ₹, status, timestamp & note*).
- **`/admin/settings`** — Edit hospital name (EN/MR/HI), city, bed count, reg. no., phone, emergency & WhatsApp numbers in 60 seconds to personalize demos for any client!

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + custom `@media print` A4 Notice Board stylesheet
- **Fonts:** `Inter` + `Noto Sans Devanagari` (clean `₹`, Marathi & Hindi rendering)
- **Database & Auth:** Supabase (PostgreSQL + RLS + `@supabase/ssr`) with automatic interactive `localStorage` Demo Mode fallback when env vars are unset
- **Icons:** Lucide React
- **Hosting:** Vercel

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The app works immediately in **Interactive Demo Mode** without any setup.

## Connecting Real Supabase (Optional for Production)
1. Create a new Supabase project.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor (creates 6 tables with strict RLS policies, FK indexes, and `app_metadata` role checks).
3. Run [`supabase/seed.sql`](./supabase/seed.sql) for initial sample data.
4. Create staff users in Supabase Auth and assign `raw_app_meta_data`:
   - `{"role": "admin"}` for Hospital Manager / Medical Director
   - `{"role": "editor"}` for Reception / Billing Staff
5. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Build & Deploy

```bash
npm run build
npm start
```

Deploy directly to Vercel and configure the same environment variables when switching from Demo Mode to live Supabase.
