"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  Department,
  Doctor,
  HospitalSettings,
  Lang,
  RateChangeLog,
  RateItem,
  RateStatus,
  StaffRole,
  StaffSession,
} from "@/lib/types";
import {
  DEMO_ACCOUNTS,
  INITIAL_DEPARTMENTS,
  INITIAL_DOCTORS,
  INITIAL_LOGS,
  INITIAL_RATES,
  INITIAL_SETTINGS,
} from "@/lib/seed-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/client";

const STORAGE_KEY = "sahyadri_hospital_demo_v1";
const LANG_KEY = "sahyadri_hospital_lang_v1";
const SESSION_KEY = "sahyadri_hospital_session_v1";

interface PersistedState {
  settings: HospitalSettings;
  departments: Department[];
  rates: RateItem[];
  doctors: Doctor[];
  logs: RateChangeLog[];
}

interface HospitalContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  settings: HospitalSettings;
  departments: Department[];
  rates: RateItem[];
  doctors: Doctor[];
  logs: RateChangeLog[];
  session: StaffSession | null;
  isSupabaseMode: boolean;
  hydrated: boolean;
  loginDemo: (role: StaffRole) => void;
  loginSupabase: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  saveRate: (
    rate: Omit<RateItem, "id" | "updated_at" | "updated_by_name" | "approved_by_name"> & {
      id?: string;
    },
    targetStatus: RateStatus,
    note?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  transitionRateStatus: (
    rateId: string,
    nextStatus: RateStatus,
    note?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  saveDoctor: (
    doctor: Omit<Doctor, "id"> & { id?: string }
  ) => Promise<{ ok: boolean; error?: string }>;
  toggleDoctorActive: (doctorId: string) => Promise<void>;
  updateSettings: (
    patch: Partial<HospitalSettings>
  ) => Promise<{ ok: boolean; error?: string }>;
  resetDemoData: () => void;
}

const HospitalContext = createContext<HospitalContextValue | null>(null);

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const isSupabaseMode = isSupabaseConfigured();

  const [lang, setLangState] = useState<Lang>("en");
  const [settings, setSettings] = useState<HospitalSettings>(INITIAL_SETTINGS);
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  const [rates, setRates] = useState<RateItem[]>(INITIAL_RATES);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [logs, setLogs] = useState<RateChangeLog[]>(INITIAL_LOGS);
  const [session, setSession] = useState<StaffSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted demo data or Supabase data on mount
  useEffect(() => {
    const savedLang = window.localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "mr" || savedLang === "hi") {
      setLangState(savedLang);
    }

    if (isSupabaseMode) {
      const supabase = createClient();
      if (supabase) {
        (async () => {
          const [sRes, dRes, rRes, docRes, lRes, userRes] = await Promise.all([
            supabase.from("hospital_settings").select("*").eq("id", 1).maybeSingle(),
            supabase.from("departments").select("*").order("display_order"),
            supabase.from("rates").select("*").order("code"),
            supabase.from("doctors").select("*").order("display_order"),
            supabase.from("rate_change_logs").select("*").order("changed_at", { ascending: false }).limit(100),
            supabase.auth.getUser(),
          ]);

          if (sRes.data) setSettings(sRes.data as HospitalSettings);
          if (dRes.data?.length) setDepartments(dRes.data as Department[]);
          if (rRes.data?.length) {
            setRates(
              rRes.data.map((row) => ({
                ...row,
                price_inr: Number(row.price_inr),
              })) as RateItem[]
            );
          }
          if (docRes.data?.length) {
            setDoctors(
              docRes.data.map((row) => ({
                ...row,
                accent_color: "from-teal-600 to-cyan-700",
              })) as Doctor[]
            );
          }
          if (lRes.data) {
            setLogs(
              lRes.data.map((row) => ({
                ...row,
                old_price: row.old_price !== null ? Number(row.old_price) : null,
                new_price: row.new_price !== null ? Number(row.new_price) : null,
              })) as RateChangeLog[]
            );
          }
          if (userRes.data?.user) {
            const roleClaim =
              (userRes.data.user.app_metadata?.role as StaffRole | undefined) === "admin"
                ? "admin"
                : "editor";
            setSession({
              email: userRes.data.user.email || "",
              full_name: userRes.data.user.email?.split("@")[0] || "Staff",
              role: roleClaim,
              mode: "supabase",
            });
          }
          setHydrated(true);
        })();
        return;
      }
    }

    // Demo localStorage mode
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        if (parsed.settings) setSettings(parsed.settings);
        if (parsed.departments?.length) setDepartments(parsed.departments);
        if (parsed.rates?.length) setRates(parsed.rates);
        if (parsed.doctors?.length) setDoctors(parsed.doctors);
        if (parsed.logs) setLogs(parsed.logs);
      }
      const rawSession = window.localStorage.getItem(SESSION_KEY);
      if (rawSession) {
        setSession(JSON.parse(rawSession) as StaffSession);
      }
    } catch {
      // Ignore corrupt storage
    }
    setHydrated(true);
  }, [isSupabaseMode]);

  const persistDemo = useCallback((next: PersistedState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }, []);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // Ignore
    }
  }, []);

  const loginDemo = useCallback((role: StaffRole) => {
    const account = DEMO_ACCOUNTS.find((a) => a.role === role) || DEMO_ACCOUNTS[0];
    const nextSession: StaffSession = {
      email: account.email,
      full_name: account.full_name,
      role: account.role,
      mode: "demo",
    };
    setSession(nextSession);
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Ignore
    }
  }, []);

  const loginSupabase = useCallback(async (email: string, password: string) => {
    const supabase = createClient();
    if (!supabase) return { error: "Supabase is not configured." };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return { error: error?.message || "Invalid email or password." };
    }
    const roleClaim =
      (data.user.app_metadata?.role as StaffRole | undefined) === "admin"
        ? "admin"
        : "editor";
    setSession({
      email: data.user.email || email,
      full_name: data.user.email?.split("@")[0] || "Staff",
      role: roleClaim,
      mode: "supabase",
    });
    return {};
  }, []);

  const logout = useCallback(async () => {
    if (isSupabaseMode) {
      const supabase = createClient();
      if (supabase) await supabase.auth.signOut();
    }
    setSession(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  }, [isSupabaseMode]);

  const saveRate = useCallback(
    async (
      input: Omit<RateItem, "id" | "updated_at" | "updated_by_name" | "approved_by_name"> & {
        id?: string;
      },
      targetStatus: RateStatus,
      note?: string
    ): Promise<{ ok: boolean; error?: string }> => {
      if (!session) return { ok: false, error: "Please sign in first." };

      // Enforce Editor restriction client-side (also enforced by Supabase RLS)
      if (session.role === "editor" && (targetStatus === "published" || targetStatus === "archived")) {
        return {
          ok: false,
          error: "Editors cannot publish or archive directly. Submit for Admin approval instead.",
        };
      }

      const now = new Date().toISOString();
      const existing = input.id ? rates.find((r) => r.id === input.id) : undefined;
      const finalId = input.id || `rate-${Date.now()}`;

      const updatedItem: RateItem = {
        ...input,
        id: finalId,
        price_inr: Number(input.price_inr),
        status: targetStatus,
        updated_by_name: session.full_name,
        approved_by_name:
          targetStatus === "published"
            ? session.full_name
            : existing?.approved_by_name ?? null,
        updated_at: now,
      };

      const action: RateChangeLog["action"] = !existing
        ? targetStatus === "published"
          ? "published"
          : targetStatus === "pending"
            ? "submitted"
            : "created"
        : targetStatus === "published" && existing.status !== "published"
          ? "published"
          : targetStatus === "pending" && existing.status !== "pending"
            ? "submitted"
            : "edited";

      const newLog: RateChangeLog = {
        id: `log-${Date.now()}`,
        rate_id: finalId,
        rate_name_en: updatedItem.name_en,
        action,
        changed_by_name: session.full_name,
        changed_by_role: session.role,
        old_price: existing ? existing.price_inr : null,
        new_price: updatedItem.price_inr,
        old_status: existing ? existing.status : null,
        new_status: targetStatus,
        note: note || null,
        changed_at: now,
      };

      if (isSupabaseMode) {
        const supabase = createClient();
        if (!supabase) return { ok: false, error: "Supabase unavailable." };
        const userRes = await supabase.auth.getUser();
        const uid = userRes.data.user?.id ?? null;

        const payload = {
          department_id: updatedItem.department_id,
          code: updatedItem.code,
          name_en: updatedItem.name_en,
          name_mr: updatedItem.name_mr,
          name_hi: updatedItem.name_hi,
          unit_en: updatedItem.unit_en,
          unit_mr: updatedItem.unit_mr,
          unit_hi: updatedItem.unit_hi,
          price_inr: updatedItem.price_inr,
          status: targetStatus,
          effective_date: updatedItem.effective_date,
          updated_by: uid,
          updated_by_name: session.full_name,
          approved_by: targetStatus === "published" ? uid : null,
          approved_by_name: updatedItem.approved_by_name,
        };

        const dbRes = existing
          ? await supabase.from("rates").update(payload).eq("id", existing.id).select().single()
          : await supabase.from("rates").insert(payload).select().single();

        if (dbRes.error) return { ok: false, error: dbRes.error.message };

        const savedRow = { ...dbRes.data, price_inr: Number(dbRes.data.price_inr) } as RateItem;
        await supabase.from("rate_change_logs").insert({
          rate_id: savedRow.id,
          rate_name_en: savedRow.name_en,
          action,
          changed_by: uid,
          changed_by_name: session.full_name,
          changed_by_role: session.role,
          old_price: newLog.old_price,
          new_price: newLog.new_price,
          old_status: newLog.old_status,
          new_status: newLog.new_status,
          note: newLog.note,
        });

        setRates((prev) =>
          existing ? prev.map((r) => (r.id === existing.id ? savedRow : r)) : [savedRow, ...prev]
        );
        setLogs((prev) => [{ ...newLog, rate_id: savedRow.id }, ...prev]);
        return { ok: true };
      }

      const nextRates = existing
        ? rates.map((r) => (r.id === existing.id ? updatedItem : r))
        : [updatedItem, ...rates];
      const nextLogs = [newLog, ...logs];
      const nextSettings =
        targetStatus === "published"
          ? { ...settings, updated_at: now }
          : settings;

      setRates(nextRates);
      setLogs(nextLogs);
      setSettings(nextSettings);
      persistDemo({ settings: nextSettings, departments, rates: nextRates, doctors, logs: nextLogs });
      return { ok: true };
    },
    [session, rates, logs, settings, departments, doctors, isSupabaseMode, persistDemo]
  );

  const transitionRateStatus = useCallback(
    async (rateId: string, nextStatus: RateStatus, note?: string) => {
      const target = rates.find((r) => r.id === rateId);
      if (!target) return { ok: false, error: "Rate item not found." };
      return saveRate(
        {
          id: target.id,
          department_id: target.department_id,
          code: target.code,
          name_en: target.name_en,
          name_mr: target.name_mr,
          name_hi: target.name_hi,
          unit_en: target.unit_en,
          unit_mr: target.unit_mr,
          unit_hi: target.unit_hi,
          price_inr: target.price_inr,
          status: target.status,
          effective_date: target.effective_date,
        },
        nextStatus,
        note
      );
    },
    [rates, saveRate]
  );

  const saveDoctor = useCallback(
    async (input: Omit<Doctor, "id"> & { id?: string }) => {
      if (!session || session.role !== "admin") {
        return { ok: false, error: "Only Admins can manage doctors." };
      }
      const existing = input.id ? doctors.find((d) => d.id === input.id) : undefined;
      const item: Doctor = {
        ...input,
        id: input.id || `doc-${Date.now()}`,
      };

      if (isSupabaseMode) {
        const supabase = createClient();
        if (!supabase) return { ok: false, error: "Supabase unavailable." };
        const { accent_color: _ac, id: _id, ...dbPayload } = item;
        void _ac;
        void _id;
        const res = existing
          ? await supabase.from("doctors").update(dbPayload).eq("id", existing.id)
          : await supabase.from("doctors").insert(dbPayload);
        if (res.error) return { ok: false, error: res.error.message };
      }

      const nextDoctors = existing
        ? doctors.map((d) => (d.id === existing.id ? item : d))
        : [...doctors, item];
      setDoctors(nextDoctors);
      if (!isSupabaseMode) {
        persistDemo({ settings, departments, rates, doctors: nextDoctors, logs });
      }
      return { ok: true };
    },
    [session, doctors, settings, departments, rates, logs, isSupabaseMode, persistDemo]
  );

  const toggleDoctorActive = useCallback(
    async (doctorId: string) => {
      const target = doctors.find((d) => d.id === doctorId);
      if (!target || !session || session.role !== "admin") return;
      await saveDoctor({ ...target, is_active: !target.is_active });
    },
    [doctors, session, saveDoctor]
  );

  const updateSettings = useCallback(
    async (patch: Partial<HospitalSettings>) => {
      if (!session || session.role !== "admin") {
        return { ok: false, error: "Only Admins can update hospital settings." };
      }
      const nextSettings: HospitalSettings = {
        ...settings,
        ...patch,
        updated_at: new Date().toISOString(),
      };
      if (isSupabaseMode) {
        const supabase = createClient();
        if (!supabase) return { ok: false, error: "Supabase unavailable." };
        const res = await supabase.from("hospital_settings").update(patch).eq("id", 1);
        if (res.error) return { ok: false, error: res.error.message };
      }
      setSettings(nextSettings);
      if (!isSupabaseMode) {
        persistDemo({ settings: nextSettings, departments, rates, doctors, logs });
      }
      return { ok: true };
    },
    [session, settings, departments, rates, doctors, logs, isSupabaseMode, persistDemo]
  );

  const resetDemoData = useCallback(() => {
    setSettings(INITIAL_SETTINGS);
    setDepartments(INITIAL_DEPARTMENTS);
    setRates(INITIAL_RATES);
    setDoctors(INITIAL_DOCTORS);
    setLogs(INITIAL_LOGS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <HospitalContext.Provider
      value={{
        lang,
        setLang,
        settings,
        departments,
        rates,
        doctors,
        logs,
        session,
        isSupabaseMode,
        hydrated,
        loginDemo,
        loginSupabase,
        logout,
        saveRate,
        transitionRateStatus,
        saveDoctor,
        toggleDoctorActive,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  const ctx = useContext(HospitalContext);
  if (!ctx) throw new Error("useHospital must be used inside HospitalProvider");
  return ctx;
}
