"use client";

import Link from "next/link";
import { ShieldCheck, BedDouble, Building2, CheckCircle2, FileText } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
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
      {/* Photo Hero Banner */}
      <section className="relative h-64 sm:h-72 overflow-hidden bg-[#062C2B]">
        <img
          src="/images/hero-hospital.jpg"
          alt={name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052A29]/90 via-[#062C2B]/70 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-6xl items-end px-4 pb-10 text-white">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-1.5">
              Our Story &amp; Standards
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">{ui.about.title}</h1>
            <p className="text-sm text-teal-100 mt-1 max-w-xl">{ui.about.subtitle}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 space-y-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 items-center rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-[#062C2B]">{name}</h2>
              <p className="text-sm font-semibold text-teal-700 mt-1">{tagline}</p>
              <p className="text-sm text-slate-600 leading-relaxed mt-4">
                This demo showcases a modern, patient-first multi-specialty hospital website built specifically for medium-sized hospitals (31–100 beds). It keeps core registration details, doctor credentials, and trilingual rates openly accessible so families know what to expect before walking in.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-[#F4F8F7] p-4">
                  <ShieldCheck className="h-5 w-5 text-teal-700 mb-1.5" />
                  <p className="text-[11px] text-slate-500">{ui.about.regLabel}</p>
                  <p className="font-mono text-xs font-bold text-slate-900 mt-0.5 break-all">
                    {settings.registration_no}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F4F8F7] p-4">
                  <Building2 className="h-5 w-5 text-teal-700 mb-1.5" />
                  <p className="text-[11px] text-slate-500">{ui.about.categoryLabel}</p>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">
                    {settings.category_label}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F4F8F7] p-4">
                  <BedDouble className="h-5 w-5 text-teal-700 mb-1.5" />
                  <p className="text-[11px] text-slate-500">{ui.about.bedsLabel}</p>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">
                    {settings.bed_count} Beds (incl. ICU)
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl aspect-[4/3] shadow-md">
                <img
                  src="/images/hospital-room.jpg"
                  alt="Modern private deluxe hospital room"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-3xl bg-[#062C2B] text-white p-7 sm:p-9 shadow-lg">
            <h2 className="text-xl font-extrabold mb-5">{ui.about.missionTitle}</h2>
            <ul className="grid gap-3.5 sm:grid-cols-2 text-sm text-teal-50">
              {[
                "Single approved rate published identically in Marathi, Hindi & English — online and on the reception notice board.",
                "Detailed itemized bill provided to every patient, with written estimates before additional non-emergency procedures.",
                "Verified doctor qualifications and Medical Council registration numbers displayed openly.",
                "Easy internal Editor → Admin approval workflow so staff never accidentally publish unreviewed pricing.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 rounded-2xl bg-white/10 border border-white/10 p-4">
                  <CheckCircle2 className="h-4 w-4 text-teal-300 shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-xs sm:text-sm">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/rates"
                className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3 text-sm font-extrabold text-[#052A29] hover:bg-white transition-all"
              >
                <FileText className="h-4 w-4" />
                {ui.cta.viewRates}
              </Link>
              <Link
                href="/patient-info"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all"
              >
                {ui.nav.rights}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </PublicShell>
  );
}
