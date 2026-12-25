"use client";

import { useState } from "react";
import { Clock, ShieldCheck, MessageCircle, Globe2 } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { buildWhatsAppLink, pickLang } from "@/lib/utils";

export default function DoctorsPage() {
  const { lang, settings, departments, doctors } = useHospital();
  const ui = getUI(lang);
  const [selectedDept, setSelectedDept] = useState("all");

  const activeDoctors = doctors.filter((d) => {
    if (!d.is_active) return false;
    if (selectedDept === "all") return true;
    const dept = departments.find((dep) => dep.id === d.department_id);
    return dept?.slug === selectedDept;
  });

  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">{ui.doctors.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{ui.doctors.subtitle}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                selectedDept === "all"
                  ? "bg-teal-700 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              {ui.doctors.allDepts}
            </button>
            {departments
              .filter((d) => d.is_active && doctors.some((doc) => doc.department_id === d.id && doc.is_active))
              .map((dept) => (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedDept(dept.slug)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    selectedDept === dept.slug
                      ? "bg-teal-700 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                </button>
              ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeDoctors.map((doc) => {
            const dept = departments.find((d) => d.id === doc.department_id);
            return (
              <div
                key={doc.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between hover:border-teal-300 transition-colors"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${doc.accent_color} text-white font-bold text-lg shadow-sm`}>
                      {doc.initials}
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800 mb-1">
                        {dept ? pickLang(dept as unknown as Record<string, unknown>, "name", lang) : "Specialist"}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900 leading-snug">{doc.name}</h2>
                      <p className="text-xs font-medium text-teal-700">
                        {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-100 p-3.5 text-xs">
                    <p className="font-semibold text-slate-800">{doc.qualification}</p>
                    <p className="flex items-center gap-1.5 text-slate-600">
                      <ShieldCheck className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      {ui.doctors.regNo}: <span className="font-mono font-semibold">{doc.registration_no}</span>
                    </p>
                    <p className="flex items-start gap-1.5 text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                      {pickLang(doc as unknown as Record<string, unknown>, "timings", lang)}
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-600">
                      <Globe2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      {doc.experience_years} {ui.doctors.exp} • {doc.languages.join(", ")}
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en, doc.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {ui.doctors.enquire}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </PublicShell>
  );
}
