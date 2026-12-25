"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Printer } from "lucide-react";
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
    <div>
      {/* Print-Only Official Hospital Notice Board Header */}
      <div className="print-only px-4 pt-4 mb-4 border-b-2 border-slate-900 pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-black">
              {settings.name_en} / {settings.name_mr}
            </h1>
            <p className="text-xs text-slate-700 mt-0.5">{settings.address_en}</p>
            <p className="text-xs text-slate-700">
              Reg. No.: {settings.registration_no} | Phone: {settings.phone} | Emergency: {settings.emergency_phone}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-bold">{ui.rates.printTitle}</p>
            <p>{ui.rates.effectiveFrom}: {formatDate(settings.rates_effective_date)}</p>
            <p>{ui.rates.lastUpdated}: {formatDateTime(settings.updated_at)}</p>
          </div>
        </div>
      </div>

      {/* Screen Navy Header */}
      <section className="no-print bg-[#052049] text-white py-12 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
              Clause 11 Public Schedule · Single Approved Rate
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.rates.title}</h1>
            <p className="text-sm text-white/80 mt-2 max-w-2xl">{ui.rates.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher inverted />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#052049] hover:bg-[#E6F0FA] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              {ui.cta.printBoard}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10">
        {/* Metadata & Notice Strip */}
        <div className="no-print mb-8 border-l-4 border-[#052049] bg-[#F4F5F7] px-5 py-4 text-xs text-[#374151] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <p className="leading-relaxed max-w-3xl">{ui.rates.disclaimer}</p>
          <p className="shrink-0 text-[#052049]">
            <span className="text-[#526071]">{ui.rates.lastUpdated}:</span>{" "}
            <strong>{formatDateTime(settings.updated_at)}</strong>
          </p>
        </div>

        {/* Search & Underline Tabs */}
        <div className="no-print mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center border border-[#B8BFC8] bg-white w-full sm:max-w-md">
              <div className="pl-3 text-[#526071]">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.rates.searchPlaceholder}
                className="w-full px-3 py-2 text-sm outline-none"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#526071]">
              {filtered.length} {ui.rates.itemsCount}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 border-b border-[#D4D8DD]">
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              className={`pb-3 text-sm font-medium border-b-2 -mb-px cursor-pointer transition-colors ${
                selectedDept === "all"
                  ? "border-[#052049] text-[#052049] font-semibold"
                  : "border-transparent text-[#526071] hover:text-[#052049]"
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
                  className={`pb-3 text-sm font-medium border-b-2 -mb-px cursor-pointer transition-colors ${
                    selectedDept === dept.slug
                      ? "border-[#052049] text-[#052049] font-semibold"
                      : "border-transparent text-[#526071] hover:text-[#052049]"
                  }`}
                >
                  {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                </button>
              ))}
          </div>
        </div>

        {/* Clean Institutional Ledger Table */}
        <div className="print-table-wrap overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#052049] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#526071]">
                <th className="py-3 pr-4">{ui.rates.codeCol}</th>
                <th className="py-3 pr-4">{ui.rates.serviceCol}</th>
                <th className="py-3 pr-4 hidden md:table-cell">{ui.rates.deptCol}</th>
                <th className="py-3 pr-4">{ui.rates.unitCol}</th>
                <th className="py-3 text-right">{ui.rates.priceCol}</th>
                <th className="no-print py-3 pl-4 text-right">Enquiry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EA] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#526071]">
                    {ui.rates.noResults}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const dept = departments.find((d) => d.id === item.department_id);
                  return (
                    <tr key={item.id} className="hover:bg-[#F4F5F7] transition-colors">
                      <td className="py-3.5 pr-4 font-mono text-xs text-[#64748B] whitespace-nowrap">
                        {item.code}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-[#1A1F2B]">
                          {pickLang(item as unknown as Record<string, unknown>, "name", lang)}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          {lang !== "en" ? `${item.name_en} · ` : ""}
                          {lang !== "mr" ? item.name_mr : ""}
                          {lang === "mr" ? item.name_hi : lang === "en" ? ` · ${item.name_hi}` : ""}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#526071] hidden md:table-cell whitespace-nowrap">
                        {dept ? pickLang(dept as unknown as Record<string, unknown>, "name", lang) : "—"}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#526071] whitespace-nowrap">
                        {pickLang(item as unknown as Record<string, unknown>, "unit", lang)}
                      </td>
                      <td className="py-3.5 text-right font-semibold text-[#052049] tabular-nums whitespace-nowrap">
                        {formatINR(item.price_inr)}
                      </td>
                      <td className="no-print py-3.5 pl-4 text-right whitespace-nowrap">
                        <a
                          href={buildWhatsAppLink(
                            settings.whatsapp_number,
                            settings.name_en,
                            `${item.name_en} (${formatINR(item.price_inr)})`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#052049] underline underline-offset-4 hover:text-[#006BE9]"
                        >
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
            {hospitalName} · {hospitalAddress} · Itemized bill issued to every patient. Additional charges for unforeseen complications require written estimate &amp; patient consent (except emergencies). DEMO DATA ONLY.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RatesPage() {
  return (
    <PublicShell>
      <Suspense fallback={<div className="p-12 text-center text-sm text-[#526071]">Loading rate card...</div>}>
        <RatesContent />
      </Suspense>
    </PublicShell>
  );
}
