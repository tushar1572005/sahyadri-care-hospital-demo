"use client";

import { History } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { useHospital } from "@/components/HospitalProvider";
import { formatDateTime, formatINR } from "@/lib/utils";

export default function AdminHistoryPage() {
  const { logs } = useHospital();

  return (
    <AdminShell>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <History className="h-6 w-6 text-teal-700" />
          Audit Log &amp; Rate Change History
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Append-only record showing who edited, submitted, approved, or archived each price and when.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-900 text-white text-xs uppercase">
              <th className="px-4 py-3">Date &amp; Time</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Price Change</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Staff</th>
              <th className="px-4 py-3">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                  No changes recorded yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                    {formatDateTime(log.changed_at)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="rounded-md bg-slate-200 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-800">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {log.rate_name_en}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                    {log.old_price !== null ? formatINR(log.old_price) : "—"} →{" "}
                    <span className="font-bold text-slate-900">
                      {log.new_price !== null ? formatINR(log.new_price) : "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                    {log.old_status || "new"} → <span className="font-semibold">{log.new_status}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-semibold text-slate-900">{log.changed_by_name}</span>
                    <span className="ml-1 text-[10px] uppercase text-teal-700">({log.changed_by_role})</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 max-w-xs">{log.note || "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
