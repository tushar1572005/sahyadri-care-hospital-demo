"use client";

import { PublicShell } from "@/components/PublicShell";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { PATIENT_RIGHTS } from "@/lib/seed-data";

export default function PatientInfoPage() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);

  return (
    <PublicShell>
      <section className="bg-[#052049] text-white py-14 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
              Clause 13 Charter · Trilingual Display
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.patientInfo.title}</h1>
            <p className="text-sm text-white/80 mt-2 max-w-2xl">{ui.patientInfo.subtitle}</p>
          </div>
          <LanguageSwitcher inverted />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 mb-14">
          {PATIENT_RIGHTS.map((r) => (
            <div key={r.num} className="border-t-2 border-[#052049] pt-4">
              <p className="font-mono text-xs font-semibold text-[#058488] mb-1.5">
                {String(r.num).padStart(2, "0")}
              </p>
              <h2 className="font-display text-xl font-medium text-[#052049]">
                {r[lang].title}
              </h2>
              <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{r[lang].desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 border-t border-[#C7CCD3] pt-10">
          <div className="border-l-2 border-[#052049] pl-5">
            <h3 className="font-display text-2xl font-medium text-[#052049] mb-2">
              {ui.patientInfo.billingTitle}
            </h3>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Every patient receives a detailed itemized bill showing consultations, investigations, procedures, room days, and medicine charges. Except in emergencies, extra procedures or complications require a written estimate and patient consent first.
            </p>
          </div>

          <div className="border-l-2 border-[#052049] pl-5">
            <h3 className="font-display text-2xl font-medium text-[#052049] mb-2">
              {ui.patientInfo.grievanceTitle}
            </h3>
            <p className="text-sm font-semibold text-[#1A1F2B]">
              {settings.grievance_officer_name}
            </p>
            <p className="text-sm text-[#4A5568] mt-1">
              Phone:{" "}
              <a href={`tel:${settings.grievance_officer_phone}`} className="font-semibold text-[#052049] underline underline-offset-2 hover:text-[#006BE9]">
                {settings.grievance_officer_phone}
              </a>
            </p>
            <p className="text-xs text-[#64748B] mt-2">
              A physical complaint register is maintained at the main reception desk.
            </p>
          </div>

          <div id="privacy" className="border-l-2 border-[#058488] pl-5">
            <h3 className="font-display text-2xl font-medium text-[#052049] mb-2">
              {ui.patientInfo.privacyTitle}
            </h3>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              This portal collects minimal enquiry details only (name, phone number, and general message). It never requests medical report uploads, prescriptions, or sensitive health history via a public web form.
            </p>
          </div>

          <div className="border-l-2 border-[#B91C1C] pl-5">
            <h3 className="font-display text-2xl font-medium text-[#7F1D1D] mb-2">
              {ui.patientInfo.emergencyTitle}
            </h3>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              This website does not provide medical diagnosis or emergency triage. For urgent symptoms or severe injury, call{" "}
              <a href={`tel:${settings.emergency_phone}`} className="font-bold text-[#B91C1C] underline">
                {settings.emergency_phone}
              </a>{" "}
              or visit the nearest Emergency Department immediately.
            </p>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
