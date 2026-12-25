"use client";

import { useState } from "react";
import { Clock, ShieldCheck, MessageCircle, Globe2 } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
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
      {/* Header Band */}
      <section className="bg-[#062C2B] text-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-2">
            Verified Credentials
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{ui.doctors.title}</h1>
          <p className="text-sm text-teal-100/90 mt-2 max-w-2xl">{ui.doctors.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDept("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold cursor-pointer transition-all ${
              selectedDept === "all"
                ? "bg-[#062C2B] text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:border-teal-500"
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
                className={`rounded-full px-4 py-2 text-xs font-bold cursor-pointer transition-all ${
                  selectedDept === dept.slug
                    ? "bg-[#062C2B] text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-teal-500"
                }`}
              >
                {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
              </button>
            ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeDoctors.map((doc, idx) => {
            const dept = departments.find((d) => d.id === doc.department_id);
            return (
              <Reveal key={doc.id} delay={(idx % 3) * 80}>
                <div className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div>
                    <div className="relative aspect-[4/4] overflow-hidden bg-slate-200">
                      {doc.photo_url ? (
                        <img
                          src={doc.photo_url}
                          alt={doc.name}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className={`h-full w-full flex items-center justify-center bg-gradient-to-br ${doc.accent_color} text-white text-4xl font-extrabold`}>
                          {doc.initials}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#052A29]/85 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-[#052A29]/75 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-bold text-teal-200">
                        {doc.experience_years} {ui.doctors.exp}
                      </span>
                      <span className="absolute top-4 right-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#062C2B]">
                        {dept ? pickLang(dept as unknown as Record<string, unknown>, "name", lang) : "Specialist"}
                      </span>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h2 className="text-xl font-extrabold leading-tight">{doc.name}</h2>
                        <p className="text-xs font-medium text-teal-200 mt-0.5">
                          {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 space-y-2 text-xs">
                      <p className="font-bold text-slate-900">{doc.qualification}</p>
                      <p className="flex items-center gap-1.5 text-slate-600">
                        <ShieldCheck className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                        {ui.doctors.regNo}: <span className="font-mono font-semibold text-slate-800">{doc.registration_no}</span>
                      </p>
                      <p className="flex items-start gap-1.5 text-slate-600">
                        <Clock className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                        {pickLang(doc as unknown as Record<string, unknown>, "timings", lang)}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-600">
                        <Globe2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                        {doc.languages.join(" • ")}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <a
                      href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en, doc.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-xs font-bold text-[#062C2B] hover:bg-[#0B5D56] hover:text-white transition-all"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {ui.doctors.enquire}
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </PublicShell>
  );
}
