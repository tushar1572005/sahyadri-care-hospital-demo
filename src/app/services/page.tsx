"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";
import { TPA_PARTNERS } from "@/lib/seed-data";

export default function ServicesPage() {
  const { lang, departments, rates } = useHospital();
  const ui = getUI(lang);

  const facilities = [
    { title: "24×7 Ambulance & Casualty", desc: "Immediate emergency stabilization and Golden Hour referral readiness." },
    { title: "10-Bed Modern ICU", desc: "Central oxygen, cardiac monitors, and trained critical care nursing." },
    { title: "In-House Pharmacy", desc: "Patients remain free to purchase prescribed medicines from any outside pharmacy." },
    { title: "Same-Day Lab Reporting", desc: "Automated pathology and digital imaging with clear turnaround times." },
  ];

  return (
    <PublicShell>
      <section className="bg-[#052049] text-white py-14 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
            Clinical Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.services.title}</h1>
          <p className="text-sm text-white/80 mt-2 max-w-2xl">{ui.services.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {departments
            .filter((d) => d.is_active)
            .map((dept, idx) => {
              const count = rates.filter(
                (r) => r.department_id === dept.id && r.status === "published"
              ).length;
              return (
                <Reveal key={dept.id} delay={(idx % 3) * 50}>
                  <article className="group h-full flex flex-col border-t-2 border-[#052049] pt-4">
                    <div className="overflow-hidden aspect-[16/10] bg-[#F4F5F7] mb-4">
                      {dept.image_url && (
                        <img
                          src={dept.image_url}
                          alt={dept.name_en}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#058488]">
                      {count} Published Rates
                    </p>
                    <h2 className="font-display text-2xl font-medium text-[#052049] mt-1 mb-2">
                      {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                    </h2>
                    <p className="text-sm text-[#4A5568] leading-relaxed flex-1">
                      {pickLang(dept as unknown as Record<string, unknown>, "description", lang)}
                    </p>
                    <div className="mt-5 pt-3 border-t border-[#E2E6EA]">
                      <Link
                        href={`/rates?dept=${dept.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#052049] hover:text-[#006BE9]"
                      >
                        {ui.services.viewRates}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
        </div>

        <div className="border-t border-[#C7CCD3] pt-12 mb-12">
          <h2 className="font-display text-3xl font-normal text-[#052049] mb-8">
            {ui.services.facilitiesTitle}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((fac, i) => (
              <div key={fac.title} className="border-t border-[#052049] pt-4">
                <p className="font-mono text-xs text-[#058488] mb-2">0{i + 1}</p>
                <h3 className="font-display text-xl font-medium text-[#052049]">{fac.title}</h3>
                <p className="text-sm text-[#4A5568] mt-1.5 leading-relaxed">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F4F5F7] border border-[#D4D8DD] p-8">
          <h3 className="font-display text-2xl font-medium text-[#052049] mb-4">
            {ui.home.tpaTitle}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-[#1A1F2B]">
            {TPA_PARTNERS.map((tpa) => (
              <div key={tpa} className="border-b border-[#C7CCD3] py-2 font-medium">
                {tpa}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
