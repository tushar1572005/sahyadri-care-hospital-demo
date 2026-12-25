"use client";

import Link from "next/link";
import {
  ArrowRight,
  Ambulance,
  Pill,
  ShieldCheck,
  Clock,
  BedDouble,
} from "lucide-react";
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
    { icon: Ambulance, title: "24×7 Ambulance & Casualty", desc: "Immediate emergency stabilization & Golden Hour referral readiness." },
    { icon: BedDouble, title: "10-Bed Modern ICU", desc: "Central oxygen, cardiac monitors, trained critical care nursing." },
    { icon: Pill, title: "In-House Pharmacy", desc: "Patients remain free to purchase prescribed medicines from any pharmacy." },
    { icon: Clock, title: "Same-Day Lab Reports", desc: "Automated pathology & digital imaging with clear turnaround times." },
  ];

  return (
    <PublicShell>
      <section className="bg-[#062C2B] text-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-2">
            Clinical Excellence &amp; Diagnostics
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{ui.services.title}</h1>
          <p className="text-sm text-teal-100/90 mt-2 max-w-2xl">{ui.services.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-14">
          {departments
            .filter((d) => d.is_active)
            .map((dept, idx) => {
              const count = rates.filter(
                (r) => r.department_id === dept.id && r.status === "published"
              ).length;
              return (
                <Reveal key={dept.id} delay={(idx % 3) * 80}>
                  <div className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <div>
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        {dept.image_url && (
                          <img
                            src={dept.image_url}
                            alt={dept.name_en}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#052A29]/65 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#062C2B]">
                          {count} published rates
                        </span>
                      </div>
                      <div className="p-6">
                        <h2 className="text-lg font-extrabold text-slate-900 mb-2">
                          {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {pickLang(dept as unknown as Record<string, unknown>, "description", lang)}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <Link
                        href={`/rates?dept=${dept.slug}`}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-xs font-bold text-[#062C2B] hover:bg-[#0B5D56] hover:text-white transition-all"
                      >
                        {ui.services.viewRates}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900 mb-5">{ui.services.facilitiesTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {facilities.map((fac) => (
            <div key={fac.title} className="rounded-2xl border border-[#DCE7E5] bg-white p-5 shadow-sm hover:border-teal-400 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 mb-3">
                <fac.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">{fac.title}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{fac.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-teal-200 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-2 text-[#062C2B] font-extrabold text-base mb-4">
            <ShieldCheck className="h-5 w-5 text-teal-700" />
            {ui.home.tpaTitle}
          </div>
          <div className="flex flex-wrap gap-2">
            {TPA_PARTNERS.map((tpa) => (
              <span key={tpa} className="rounded-xl bg-[#F4F8F7] border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800">
                {tpa}
              </span>
            ))}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
