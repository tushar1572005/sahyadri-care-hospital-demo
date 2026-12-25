export type Lang = "en" | "mr" | "hi";

export type RateStatus = "draft" | "pending" | "published" | "archived";

export type StaffRole = "editor" | "admin";

export interface HospitalSettings {
  id: number;
  name_en: string;
  name_mr: string;
  name_hi: string;
  tagline_en: string;
  tagline_mr: string;
  tagline_hi: string;
  bed_count: number;
  category_label: string;
  registration_no: string;
  address_en: string;
  address_mr: string;
  address_hi: string;
  city: string;
  phone: string;
  emergency_phone: string;
  whatsapp_number: string;
  email: string;
  opd_hours_en: string;
  opd_hours_mr: string;
  opd_hours_hi: string;
  visiting_hours_en: string;
  grievance_officer_name: string;
  grievance_officer_phone: string;
  rates_effective_date: string;
  updated_at: string;
}

export interface Department {
  id: string;
  slug: string;
  name_en: string;
  name_mr: string;
  name_hi: string;
  description_en: string;
  description_mr: string;
  description_hi: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
}

export interface RateItem {
  id: string;
  department_id: string;
  code: string;
  name_en: string;
  name_mr: string;
  name_hi: string;
  unit_en: string;
  unit_mr: string;
  unit_hi: string;
  price_inr: number;
  status: RateStatus;
  effective_date: string;
  updated_by_name: string;
  approved_by_name: string | null;
  updated_at: string;
}

export interface Doctor {
  id: string;
  department_id: string;
  name: string;
  designation_en: string;
  designation_mr: string;
  designation_hi: string;
  qualification: string;
  registration_no: string;
  timings_en: string;
  timings_mr: string;
  timings_hi: string;
  experience_years: number;
  languages: string[];
  initials: string;
  photo_url?: string;
  accent_color: string;
  is_active: boolean;
  display_order: number;
}

export interface RateChangeLog {
  id: string;
  rate_id: string | null;
  rate_name_en: string;
  action: "created" | "edited" | "submitted" | "published" | "archived" | "restored";
  changed_by_name: string;
  changed_by_role: StaffRole;
  old_price: number | null;
  new_price: number | null;
  old_status: RateStatus | null;
  new_status: RateStatus | null;
  note: string | null;
  changed_at: string;
}

export interface StaffSession {
  email: string;
  full_name: string;
  role: StaffRole;
  mode: "demo" | "supabase";
}
