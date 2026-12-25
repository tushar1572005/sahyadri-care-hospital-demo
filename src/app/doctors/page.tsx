"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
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
      <section className="bg-[#052049] text-white py-14 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
            Medical Faculty Directory
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.doctors.title}</h1>
          <p className="text-sm text-white/80 mt-2 max-w-2xl">{ui.doctors.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        {/* Clean underline tabs */}
        <div className="flex flex-wrap gap-6 border-b border-[#D4D8DD] mb-10">
          <button
            type="button"
            onClick={() => setSelectedDept("all")}
            className={`pb-3 text-sm font-medium border-b-2 -mb-px cursor-pointer transition-colors ${
              selectedDept === "all"
                ? "border-[#052049] text-[#052049] font-semibold"
                : "border-transparent text-[#526071] hover:text-[#052049]"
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

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {activeDoctors.map((doc, idx) => {
            const dept = departments.find((d) => d.id === doc.department_id);
            return (
              <Reveal key={doc.id} delay={(idx % 3) * 50}>
                <article className="group h-full flex flex-col">
                  <div className="overflow-hidden aspect-[4/4] bg-[#F4F5F7] mb-4">
                    {doc.photo_url ? (
                      <img
                        src={doc.photo_url}
                        alt={doc.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-[#052049] text-white font-display text-4xl">
                        {doc.initials}
                      </div>
                    )}
                  </div>
                  <div className="border-t border-[#D4D8DD] pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#058488]">
                        {dept ? pickLang(dept as unknown as Record<string, unknown>, "name", lang) : "Specialist"} · {doc.experience_years} {ui.doctors.exp}
                      </p>
                      <h2 className="font-display text-2xl font-medium text-[#052049] mt-1">
                        {doc.name}
                      </h2>
                      <p className="text-sm font-medium text-[#374151] mt-0.5">
                        {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                      </p>
                      <dl className="mt-3 space-y-1.5 text-xs text-[#4A5568]">
                        <div>
                          <dt className="sr-only">Qualification</dt>
                          <dd className="font-semibold text-[#1A1F2B]">{doc.qualification}</dd>
                        </div>
                        <div>
                          <dt className="inline text-[#64748B]">{ui.doctors.regNo}: </dt>
                          <dd className="inline font-mono text-[#1A1F2B]">{doc.registration_no}</dd>
                        </div>
                        <div>
                          <dt className="inline text-[#64748B]">{ui.doctors.timings}: </dt>
                          <dd className="inline">{pickLang(doc as unknown as Record<string, unknown>, "timings", lang)}</dd>
                        </div>
                        <div>
                          <dt className="inline text-[#64748B]">{ui.doctors.languages}: </dt>
                          <dd className="inline">{doc.languages.join(", ")}</dd>
                        </div>
                      </dl>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#ECEFF2]">
                      <a
                        href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en, doc.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#052049] hover:text-[#006BE9] transition-colors"
                      >
                        {ui.doctors.enquire}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </PublicShell>
  );
}
