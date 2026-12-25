"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FileEdit,
  Stethoscope,
  ArrowRight,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { useHospital } from "@/components/HospitalProvider";
import { formatDateTime, formatINR } from "@/lib/utils";

export default function AdminDashboardPage() {
  const { rates, doctors, logs, session, transitionRateStatus, settings } = useHospital();

  const published = rates.filter((r) => r.status === "published");
  const pending = rates.filter((r) => r.status === "pending");
  const drafts = rates.filter((r) => r.status === "draft");
  const activeDoctors = doctors.filter((d) => d.is_active);

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-600">
            Last published update: <span className="font-semibold">{formatDateTime(settings.updated_at)}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/rates"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" />
            Open Printable Board
          </Link>
          <Link
            href="/admin/rates"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
          >
            Manage Rates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { label: "Published Rates", value: published.length, icon: CheckCircle2, color: "text-emerald-700 bg-emerald-50" },
          { label: "Pending Approval", value: pending.length, icon: Clock, color: "text-amber-700 bg-amber-50" },
          { label: "Draft Items", value: drafts.length, icon: FileEdit, color: "text-slate-700 bg-slate-200" },
          { label: "Active Doctors", value: activeDoctors.length, icon: Stethoscope, color: "text-teal-700 bg-teal-50" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${card.color} mb-3`}>
              <card.icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{card.value}</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pending Approvals Queue */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Pending Approvals</h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
              {pending.length} waiting
            </span>
          </div>
          {pending.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              All submitted rate changes have been reviewed!
            </p>
          ) : (
            <div className="space-y-3">
              {pending.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name_en}</p>
                    <p className="text-xs text-slate-600">
                      {item.name_mr} • {item.name_hi}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      By {item.updated_by_name} • <strong className="text-slate-900">{formatINR(item.price_inr)}</strong>
                    </p>
                  </div>
                  {session?.role === "admin" ? (
                    <button
                      type="button"
                      onClick={() =>
                        transitionRateStatus(item.id, "published", "Approved via dashboard quick action.")
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Approve &amp; Publish
                    </button>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-800">
                      Awaiting Admin
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Audit Logs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Recent Change History</h2>
            <Link href="/admin/history" className="text-xs font-semibold text-teal-700 hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-2.5">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 truncate">{log.rate_name_en}</span>
                  <span className="uppercase font-bold text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                    {log.action}
                  </span>
                </div>
                <p className="text-slate-600 mt-1">
                  {log.changed_by_name} ({log.changed_by_role})
                  {log.old_price !== null && log.new_price !== null && log.old_price !== log.new_price
                    ? ` • ${formatINR(log.old_price)} → ${formatINR(log.new_price)}`
                    : log.new_price !== null
                      ? ` • ${formatINR(log.new_price)}`
                      : ""}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">{formatDateTime(log.changed_at)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
