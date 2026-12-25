"use client";

import Link from "next/link";
import { ShieldCheck, BedDouble, Building2, CheckCircle2, FileText } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";

export default function AboutPage() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const name = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const tagline = pickLang(settings as unknown as Record<string, unknown>, "tagline", lang);

  return (
    <PublicShell>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">{ui.about.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{ui.about.subtitle}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-slate-900">{name}</h2>
          <p className="text-sm font-medium text-teal-700 mt-1">{tagline}</p>
          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            This demo showcases a clean, patient-friendly multi-specialty hospital website built specifically for medium-sized hospitals (31–100 beds). It keeps core registration details, doctor credentials, and trilingual rates openly accessible so families know what to expect before walking in.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <ShieldCheck className="h-5 w-5 text-teal-700 mb-2" />
              <p className="text-xs text-slate-500">{ui.about.regLabel}</p>
              <p className="font-mono text-sm font-bold text-slate-900 mt-0.5">
                {settings.registration_no}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Building2 className="h-5 w-5 text-teal-700 mb-2" />
              <p className="text-xs text-slate-500">{ui.about.categoryLabel}</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">
                {settings.category_label}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <BedDouble className="h-5 w-5 text-teal-700 mb-2" />
              <p className="text-xs text-slate-500">{ui.about.bedsLabel}</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">
                {settings.bed_count} Beds (incl. ICU)
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{ui.about.missionTitle}</h2>
          <ul className="space-y-3 text-sm text-slate-700">
            {[
              "Single approved rate published identically in Marathi, Hindi & English — online and on the reception notice board.",
              "Detailed itemized bill provided to every patient, with written estimates before additional non-emergency procedures.",
              "Verified doctor qualifications and Medical Council registration numbers displayed openly.",
              "Easy internal Editor → Admin approval workflow so staff never accidentally publish unreviewed pricing.",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/rates"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <FileText className="h-4 w-4" />
              {ui.cta.viewRates}
            </Link>
            <Link
              href="/patient-info"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {ui.nav.rights}
            </Link>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
