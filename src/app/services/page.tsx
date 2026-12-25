"use client";

import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  Microscope,
  ScanLine,
  HeartPulse,
  BedDouble,
  Ambulance,
  Pill,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";
import { TPA_PARTNERS } from "@/lib/seed-data";

const ICONS = [Stethoscope, Microscope, ScanLine, HeartPulse, BedDouble];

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
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">{ui.services.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.services.subtitle}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {departments
            .filter((d) => d.is_active)
            .map((dept, i) => {
              const Icon = ICONS[i % ICONS.length];
              const count = rates.filter(
                (r) => r.department_id === dept.id && r.status === "published"
              ).length;
              return (
                <div
                  key={dept.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 mb-2">
                      {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pickLang(dept as unknown as Record<string, unknown>, "description", lang)}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      {count} published rates
                    </span>
                    <Link
                      href={`/rates?dept=${dept.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800"
                    >
                      {ui.services.viewRates}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-4">{ui.services.facilitiesTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {facilities.map((fac) => (
            <div key={fac.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <fac.icon className="h-5 w-5 text-teal-700 mb-2.5" />
              <h3 className="text-sm font-bold text-slate-900">{fac.title}</h3>
              <p className="text-xs text-slate-600 mt-1">{fac.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
          <div className="flex items-center gap-2 text-teal-900 font-bold text-base mb-3">
            <ShieldCheck className="h-5 w-5 text-teal-700" />
            {ui.home.tpaTitle}
          </div>
          <div className="flex flex-wrap gap-2">
            {TPA_PARTNERS.map((tpa) => (
              <span key={tpa} className="rounded-lg bg-white border border-teal-200 px-3 py-1.5 text-xs font-semibold text-slate-800">
                {tpa}
              </span>
            ))}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
