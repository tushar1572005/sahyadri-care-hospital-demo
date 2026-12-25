"use client";

import { useState, useEffect } from "react";
import { Save, CheckCircle2 } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { useHospital } from "@/components/HospitalProvider";

export default function AdminSettingsPage() {
  const { session, settings, updateSettings } = useHospital();
  const isAdmin = session?.role === "admin";
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateSettings(form);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Hospital Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Rebrand the entire demo website (name, city, WhatsApp, registration no.) in 60 seconds before pitching any real hospital!
        </p>
      </div>

      {!isAdmin && (
        <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900">
          Read-only for Editors: Only Admins can change hospital identity and contact settings.
        </div>
      )}

      {saved && (
        <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Settings saved! Public pages and printable notice board updated immediately.
        </div>
      )}

      <form onSubmit={handleSave} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold mb-1">Hospital Name (English)</label>
            <input disabled={!isAdmin} value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">मराठी नाव (Marathi)</label>
            <input disabled={!isAdmin} value={form.name_mr} onChange={(e) => setForm({ ...form, name_mr: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">हिन्दी नाम (Hindi)</label>
            <input disabled={!isAdmin} value={form.name_hi} onChange={(e) => setForm({ ...form, name_hi: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold mb-1">City</label>
            <input disabled={!isAdmin} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Bed Count</label>
            <input type="number" disabled={!isAdmin} value={form.bed_count} onChange={(e) => setForm({ ...form, bed_count: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Registration No.</label>
            <input disabled={!isAdmin} value={form.registration_no} onChange={(e) => setForm({ ...form, registration_no: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono disabled:bg-slate-100" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold mb-1">Reception Phone</label>
            <input disabled={!isAdmin} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">24×7 Emergency Phone</label>
            <input disabled={!isAdmin} value={form.emergency_phone} onChange={(e) => setForm({ ...form, emergency_phone: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">WhatsApp Number (digits only, with 91)</label>
            <input disabled={!isAdmin} value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono disabled:bg-slate-100" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold mb-1">Grievance Officer Name</label>
            <input disabled={!isAdmin} value={form.grievance_officer_name} onChange={(e) => setForm({ ...form, grievance_officer_name: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Rates Effective Date</label>
            <input type="date" disabled={!isAdmin} value={form.rates_effective_date} onChange={(e) => setForm({ ...form, rates_effective_date: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100" />
          </div>
        </div>

        {isAdmin && (
          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Save Settings
            </button>
          </div>
        )}
      </form>
    </AdminShell>
  );
}
