"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Printer,
  CalendarClock,
  Info,
  MessageCircle,
  Hospital,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import {
  buildWhatsAppLink,
  formatDate,
  formatDateTime,
  formatINR,
  pickLang,
} from "@/lib/utils";

function RatesContent() {
  const { lang, settings, departments, rates } = useHospital();
  const ui = getUI(lang);
  const searchParams = useSearchParams();
  const initialDeptSlug = searchParams.get("dept") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedDept, setSelectedDept] = useState<string>(initialDeptSlug);

  const publishedRates = useMemo(
    () => rates.filter((r) => r.status === "published"),
    [rates]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedRates.filter((item) => {
      const dept = departments.find((d) => d.id === item.department_id);
      if (selectedDept !== "all" && dept?.slug !== selectedDept) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.name_en.toLowerCase().includes(q) ||
        item.name_mr.toLowerCase().includes(q) ||
        item.name_hi.toLowerCase().includes(q) ||
        (dept?.name_en.toLowerCase().includes(q) ?? false)
      );
    });
  }, [publishedRates, departments, selectedDept, query]);

  const hospitalName = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const hospitalAddress = pickLang(settings as unknown as Record<string, unknown>, "address", lang);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      {/* Print-Only Official Hospital Notice Board Header */}
      <div className="print-only mb-4 border-b-2 border-slate-900 pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-black flex items-center gap-2">
              <Hospital className="h-5 w-5" />
              {settings.name_en} / {settings.name_mr}
            </h1>
            <p className="text-xs text-slate-700 mt-0.5">{settings.address_en}</p>
            <p className="text-xs text-slate-700">
              Reg. No.: {settings.registration_no} | Phone: {settings.phone} | Emergency: {settings.emergency_phone}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-bold">{ui.rates.printTitle}</p>
            <p>
              {ui.rates.effectiveFrom}: {formatDate(settings.rates_effective_date)}
            </p>
            <p>
              {ui.rates.lastUpdated}: {formatDateTime(settings.updated_at)}
            </p>
          </div>
        </div>
      </div>

      {/* Screen Header */}
      <div className="no-print mb-6 rounded-3xl bg-[#062C2B] text-white p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-teal-400/20 border border-teal-300/30 px-3 py-1 text-xs font-semibold text-teal-200 mb-2.5">
            Clause 11 Transparency Layout • Single Approved Price
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {ui.rates.title}
          </h1>
          <p className="text-sm text-teal-100/90 mt-1.5 max-w-2xl">
            {ui.rates.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="rounded-full bg-white p-1">
            <LanguageSwitcher compact />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-2.5 text-xs font-extrabold text-[#052A29] hover:bg-white transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            {ui.cta.printBoard}
          </button>
        </div>
      </div>

      {/* Timestamps & Notice */}
      <div className="no-print mb-6 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-3">
          <CalendarClock className="h-5 w-5 text-teal-700 shrink-0" />
          <div>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              {ui.rates.lastUpdated}
            </p>
            <p className="text-sm font-bold text-slate-900">
              {formatDateTime(settings.updated_at)}
            </p>
          </div>
        </div>
        <div className="md:col-span-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-950">
          <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{ui.rates.disclaimer}</p>
        </div>
      </div>

      {/* Search + Department Filter */}
      <div className="no-print mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.rates.searchPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100"
            />
          </div>
          <p className="text-xs font-semibold text-slate-500">
            {filtered.length} {ui.rates.itemsCount}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDept("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedDept === "all"
                ? "bg-teal-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {ui.rates.allCategories}
          </button>
          {departments
            .filter((d) => d.is_active)
            .map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => setSelectedDept(dept.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedDept === dept.slug
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
              </button>
            ))}
        </div>
      </div>

      {/* Rate Table */}
      <div className="print-table-wrap overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-semibold">{ui.rates.codeCol}</th>
              <th className="px-4 py-3 font-semibold">{ui.rates.serviceCol}</th>
              <th className="px-4 py-3 font-semibold hidden md:table-cell">{ui.rates.deptCol}</th>
              <th className="px-4 py-3 font-semibold">{ui.rates.unitCol}</th>
              <th className="px-4 py-3 font-semibold text-right">{ui.rates.priceCol}</th>
              <th className="no-print px-4 py-3 font-semibold text-right">Enquiry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  {ui.rates.noResults}
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const dept = departments.find((d) => d.id === item.department_id);
                const label = pickLang(item as unknown as Record<string, unknown>, "name", lang);
                const unit = pickLang(item as unknown as Record<string, unknown>, "unit", lang);
                const deptLabel = dept
                  ? pickLang(dept as unknown as Record<string, unknown>, "name", lang)
                  : "—";
                return (
                  <tr key={item.id} className="hover:bg-teal-50/40 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {item.code}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{label}</p>
                      {/* Show other two languages cleanly as compact reference on print */}
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {lang !== "en" ? `${item.name_en} • ` : ""}
                        {lang !== "mr" ? `${item.name_mr}` : ""}
                        {lang === "mr" ? item.name_hi : lang === "en" ? ` • ${item.name_hi}` : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 hidden md:table-cell whitespace-nowrap">
                      {deptLabel}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                      {unit}
                    </td>
                    <td className="px-4 py-3 text-right font-extrabold text-slate-900 text-base tabular-nums whitespace-nowrap">
                      {formatINR(item.price_inr)}
                    </td>
                    <td className="no-print px-4 py-3 text-right whitespace-nowrap">
                      <a
                        href={buildWhatsAppLink(
                          settings.whatsapp_number,
                          settings.name_en,
                          `${item.name_en} (${formatINR(item.price_inr)})`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Print-Only Footer */}
      <div className="print-only mt-4 border-t border-slate-400 pt-2 text-[10px] text-slate-700">
        <p className="font-semibold">{ui.rates.printFooter}</p>
        <p className="mt-1">
          {hospitalName} • {hospitalAddress} • Itemized bill issued to every patient. Additional charges for unforeseen complications require written estimate &amp; patient consent (except emergencies). DEMO DATA ONLY.
        </p>
      </div>
    </div>
  );
}

export default function RatesPage() {
  return (
    <PublicShell>
      <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading rate card...</div>}>
        <RatesContent />
      </Suspense>
    </PublicShell>
  );
}
