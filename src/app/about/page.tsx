"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <section className="bg-[#052049] text-white py-14 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
            Our Institution
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.about.title}</h1>
          <p className="text-sm text-white/80 mt-2 max-w-2xl">{ui.about.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-14">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium text-[#052049]">{name}</h2>
            <p className="text-sm font-semibold text-[#058488] mt-1">{tagline}</p>
            <p className="text-[15px] text-[#4A5568] leading-relaxed mt-5">
              This demo illustrates an institutional-grade website built for medium-sized multi-specialty hospitals (31–100 beds). It prioritizes legibility, factual registration details, verified doctor credentials, and openly published trilingual rate schedules.
            </p>

            <dl className="mt-8 border-t border-[#C7CCD3] divide-y divide-[#E2E6EA] text-sm">
              <div className="py-3.5 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#526071] font-medium">{ui.about.regLabel}</dt>
                <dd className="sm:col-span-2 font-mono font-semibold text-[#052049]">
                  {settings.registration_no}
                </dd>
              </div>
              <div className="py-3.5 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#526071] font-medium">{ui.about.categoryLabel}</dt>
                <dd className="sm:col-span-2 font-semibold text-[#1A1F2B]">
                  {settings.category_label}
                </dd>
              </div>
              <div className="py-3.5 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#526071] font-medium">{ui.about.bedsLabel}</dt>
                <dd className="sm:col-span-2 font-semibold text-[#1A1F2B]">
                  {settings.bed_count} Beds (including 10-bed ICU)
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <img
              src="/images/hospital-room.jpg"
              alt="Private patient recovery room"
              className="w-full aspect-[4/3] object-cover"
            />
            <p className="mt-2 text-xs text-[#64748B]">
              Clean inpatient private room with transparent published per-day charges.
            </p>
          </div>
        </div>

        <div className="bg-[#F4F5F7] border-t-2 border-[#052049] p-8 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#052049] mb-6">
            {ui.about.missionTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 text-sm text-[#374151]">
            {[
              "Single approved rate published identically in Marathi, Hindi, and English — online and on the reception notice board.",
              "Detailed itemized bill provided to every patient, with written estimates before additional non-emergency procedures.",
              "Verified doctor qualifications and Medical Council registration numbers displayed openly.",
              "Internal Editor-to-Admin approval workflow preventing accidental publication of unreviewed prices.",
            ].map((point, idx) => (
              <div key={point} className="border-t border-[#C7CCD3] pt-3">
                <p className="font-mono text-xs text-[#058488] mb-1">0{idx + 1}</p>
                <p className="leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link href="/rates" className="editorial-link text-sm">
              {ui.cta.viewRates}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/patient-info" className="editorial-link text-sm">
              {ui.nav.rights}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
