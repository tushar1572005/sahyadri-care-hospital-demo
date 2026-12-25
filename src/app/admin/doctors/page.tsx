"use client";

import { useState } from "react";
import { Plus, Pencil, ShieldCheck, X } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { useHospital } from "@/components/HospitalProvider";
import { Doctor } from "@/lib/types";

export default function AdminDoctorsPage() {
  const { session, doctors, departments, saveDoctor, toggleDoctorActive } = useHospital();
  const isAdmin = session?.role === "admin";

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<Doctor, "id"> & { id?: string }>({
    department_id: departments[0]?.id || "dept-opd",
    name: "",
    designation_en: "",
    designation_mr: "",
    designation_hi: "",
    qualification: "",
    registration_no: "",
    timings_en: "",
    timings_mr: "",
    timings_hi: "",
    experience_years: 8,
    languages: ["English", "Marathi", "Hindi"],
    initials: "DR",
    accent_color: "from-teal-600 to-cyan-700",
    is_active: true,
    display_order: doctors.length + 1,
  });

  const openEdit = (doc: Doctor) => {
    setForm({ ...doc });
    setModalOpen(true);
  };

  const openNew = () => {
    setForm({
      department_id: departments[0]?.id || "dept-opd",
      name: "",
      designation_en: "",
      designation_mr: "",
      designation_hi: "",
      qualification: "",
      registration_no: "",
      timings_en: "Mon–Sat: 10:00 AM – 2:00 PM",
      timings_mr: "सोम–शनि: स. १०:०० – दु. २:००",
      timings_hi: "सोम–शनि: सुबह 10:00 – दोपहर 2:00",
      experience_years: 8,
      languages: ["English", "Marathi", "Hindi"],
      initials: "DR",
      accent_color: "from-teal-600 to-cyan-700",
      is_active: true,
      display_order: doctors.length + 1,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parts = form.name.replace(/^Dr\.?\s*/i, "").trim().split(/\s+/);
    const initials = parts.map((p) => p[0] || "").join("").slice(0, 2).toUpperCase() || "DR";
    await saveDoctor({ ...form, initials });
    setModalOpen(false);
  };

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Doctors Directory</h1>
          <p className="text-sm text-slate-600">
            Manage verified names, qualifications, medical registration numbers &amp; OPD schedules.
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add Doctor
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900">
          Read-only for Editors: Only Admins can add, edit, or deactivate doctor profiles.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className={`rounded-2xl border bg-white p-5 shadow-sm ${
              doc.is_active ? "border-slate-200" : "border-slate-200 opacity-60"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${doc.accent_color} text-white font-bold text-sm`}>
                  {doc.initials}
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">{doc.name}</h2>
                  <p className="text-xs text-teal-700 font-medium">{doc.designation_en}</p>
                </div>
              </div>
              {isAdmin && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(doc)}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDoctorActive(doc.id)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer ${
                      doc.is_active
                        ? "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {doc.is_active ? "Hide" : "Show"}
                  </button>
                </div>
              )}
            </div>
            <div className="mt-3 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-800">{doc.qualification}</p>
              <p className="flex items-center gap-1 font-mono">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                {doc.registration_no}
              </p>
              <p>{doc.timings_en}</p>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form onSubmit={handleSubmit} className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-extrabold text-slate-900">
                {form.id ? "Edit Doctor Profile" : "Add New Doctor"}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Department</label>
                <select value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name_en}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Qualification *</label>
                <input required value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Reg. Number *</label>
                <input required value={form.registration_no} onChange={(e) => setForm({ ...form, registration_no: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Designation (English) *</label>
              <input required value={form.designation_en} onChange={(e) => setForm({ ...form, designation_en: e.target.value, designation_mr: form.designation_mr || e.target.value, designation_hi: form.designation_hi || e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">OPD Timings (English) *</label>
              <input required value={form.timings_en} onChange={(e) => setForm({ ...form, timings_en: e.target.value, timings_mr: form.timings_mr || e.target.value, timings_hi: form.timings_hi || e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold">Cancel</button>
              <button type="submit" className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white cursor-pointer">Save Doctor</button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
