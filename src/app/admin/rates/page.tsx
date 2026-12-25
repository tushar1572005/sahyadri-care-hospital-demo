"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  CheckCircle2,
  Send,
  Archive,
  RotateCcw,
  X,
  Search,
} from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { useHospital } from "@/components/HospitalProvider";
import { RateItem, RateStatus } from "@/lib/types";
import { formatINR } from "@/lib/utils";

const STATUS_BADGES: Record<RateStatus, string> = {
  published: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  draft: "bg-slate-200 text-slate-700",
  archived: "bg-rose-100 text-rose-700",
};

interface FormState {
  id?: string;
  department_id: string;
  code: string;
  name_en: string;
  name_mr: string;
  name_hi: string;
  unit_en: string;
  unit_mr: string;
  unit_hi: string;
  price_inr: string;
  effective_date: string;
  note: string;
}

export default function AdminRatesPage() {
  const { session, departments, rates, saveRate, transitionRateStatus, settings } =
    useHospital();

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string>("");
  const [form, setForm] = useState<FormState>({
    department_id: departments[0]?.id || "dept-opd",
    code: "",
    name_en: "",
    name_mr: "",
    name_hi: "",
    unit_en: "Per Service",
    unit_mr: "प्रति सेवा",
    unit_hi: "प्रति सेवा",
    price_inr: "",
    effective_date: settings.rates_effective_date,
    note: "",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rates.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.name_en.toLowerCase().includes(q) ||
        r.name_mr.toLowerCase().includes(q) ||
        r.name_hi.toLowerCase().includes(q)
      );
    });
  }, [rates, statusFilter, query]);

  const openNew = () => {
    setFeedback("");
    setForm({
      department_id: departments[0]?.id || "dept-opd",
      code: `SRV-${Math.floor(100 + Math.random() * 900)}`,
      name_en: "",
      name_mr: "",
      name_hi: "",
      unit_en: "Per Test",
      unit_mr: "प्रति चाचणी",
      unit_hi: "प्रति जांच",
      price_inr: "",
      effective_date: settings.rates_effective_date,
      note: "",
    });
    setModalOpen(true);
  };

  const openEdit = (item: RateItem) => {
    setFeedback("");
    setForm({
      id: item.id,
      department_id: item.department_id,
      code: item.code,
      name_en: item.name_en,
      name_mr: item.name_mr,
      name_hi: item.name_hi,
      unit_en: item.unit_en,
      unit_mr: item.unit_mr,
      unit_hi: item.unit_hi,
      price_inr: String(item.price_inr),
      effective_date: item.effective_date,
      note: "",
    });
    setModalOpen(true);
  };

  const handleSave = async (targetStatus: RateStatus) => {
    if (!form.name_en.trim() || !form.name_mr.trim() || !form.name_hi.trim()) {
      setFeedback("Please fill English, Marathi, and Hindi labels.");
      return;
    }
    const price = Number(form.price_inr);
    if (Number.isNaN(price) || price < 0) {
      setFeedback("Please enter a valid price in ₹.");
      return;
    }

    const res = await saveRate(
      {
        id: form.id,
        department_id: form.department_id,
        code: form.code.trim().toUpperCase(),
        name_en: form.name_en.trim(),
        name_mr: form.name_mr.trim(),
        name_hi: form.name_hi.trim(),
        unit_en: form.unit_en.trim() || "Per Service",
        unit_mr: form.unit_mr.trim() || "प्रति सेवा",
        unit_hi: form.unit_hi.trim() || "प्रति सेवा",
        price_inr: price,
        status: targetStatus,
        effective_date: form.effective_date,
      },
      targetStatus,
      form.note.trim() || undefined
    );

    if (!res.ok) {
      setFeedback(res.error || "Could not save.");
      return;
    }
    setModalOpen(false);
  };

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Trilingual Rates Manager</h1>
          <p className="text-xs sm:text-sm text-slate-600">
            One row = English + Marathi + Hindi + single approved ₹ price.
            {session?.role === "editor"
              ? " (Editors submit drafts for Admin approval.)"
              : " (Admins can approve & publish directly.)"}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add New Rate
        </button>
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search code or name..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-xs outline-none focus:border-teal-600"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["all", "published", "pending", "draft", "archived"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize cursor-pointer ${
                statusFilter === st
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Rates Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-900 text-white text-xs uppercase">
              <th className="px-3.5 py-3">Code</th>
              <th className="px-3.5 py-3">Service (EN / मराठी / हिन्दी)</th>
              <th className="px-3.5 py-3 text-right">Price (₹)</th>
              <th className="px-3.5 py-3">Status</th>
              <th className="px-3.5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((item) => {
              const canEdit =
                session?.role === "admin" ||
                (session?.role === "editor" && (item.status === "draft" || item.status === "pending"));
              return (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-3.5 py-3 font-mono text-xs text-slate-500 whitespace-nowrap">
                    {item.code}
                  </td>
                  <td className="px-3.5 py-3">
                    <p className="font-semibold text-slate-900">{item.name_en}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.name_mr} • {item.name_hi}
                    </p>
                  </td>
                  <td className="px-3.5 py-3 text-right font-extrabold text-slate-900 tabular-nums whitespace-nowrap">
                    {formatINR(item.price_inr)}
                  </td>
                  <td className="px-3.5 py-3 whitespace-nowrap">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${STATUS_BADGES[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          title="Edit"
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {item.status === "draft" && (
                        <button
                          type="button"
                          onClick={() => transitionRateStatus(item.id, "pending", "Submitted for review")}
                          title="Submit for Approval"
                          className="rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-200 cursor-pointer inline-flex items-center gap-1"
                        >
                          <Send className="h-3 w-3" />
                          Submit
                        </button>
                      )}
                      {session?.role === "admin" && (item.status === "pending" || item.status === "draft") && (
                        <button
                          type="button"
                          onClick={() => transitionRateStatus(item.id, "published", "Approved & published")}
                          className="rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-emerald-500 cursor-pointer inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Publish
                        </button>
                      )}
                      {session?.role === "admin" && item.status === "published" && (
                        <button
                          type="button"
                          onClick={() => transitionRateStatus(item.id, "archived", "Archived")}
                          title="Archive (never delete)"
                          className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {session?.role === "admin" && item.status === "archived" && (
                        <button
                          type="button"
                          onClick={() => transitionRateStatus(item.id, "draft", "Restored to draft")}
                          className="rounded-lg border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer inline-flex items-center gap-1"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Restore
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Side-by-Side Trilingual Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                {form.id ? "Edit Trilingual Rate" : "Add New Trilingual Rate"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {feedback && (
              <div className="mb-3 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
                {feedback}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Code</label>
                <input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                <select
                  value={form.department_id}
                  onChange={(e) => setForm({ ...form, department_id: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name_en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Single Approved Price (₹) *
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.price_inr}
                  onChange={(e) => setForm({ ...form, price_inr: e.target.value })}
                  className="w-full rounded-lg border-2 border-teal-500 px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>

            {/* Side-by-side EN / MR / HI fields */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3 mb-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
                Side-by-Side 3-Language Labels (Verify Same Meaning Before Publishing)
              </p>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">English Name *</label>
                <input
                  value={form.name_en}
                  onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                  placeholder="e.g., Vitamin B12 Test"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">मराठी नाव (Marathi) *</label>
                  <input
                    value={form.name_mr}
                    onChange={(e) => setForm({ ...form, name_mr: e.target.value })}
                    placeholder="उदा. व्हिटॅमिन बी१२ तपासणी"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">हिन्दी नाम (Hindi) *</label>
                  <input
                    value={form.name_hi}
                    onChange={(e) => setForm({ ...form, name_hi: e.target.value })}
                    placeholder="जैसे विटामिन बी12 जांच"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 mb-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Effective Date</label>
                <input
                  type="date"
                  value={form.effective_date}
                  onChange={(e) => setForm({ ...form, effective_date: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Audit Note (optional)</label>
                <input
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Reason for change"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleSave("draft")}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => handleSave("pending")}
                className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                Submit for Approval
              </button>
              {session?.role === "admin" && (
                <button
                  type="button"
                  onClick={() => handleSave("published")}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                >
                  Approve &amp; Publish Live
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
