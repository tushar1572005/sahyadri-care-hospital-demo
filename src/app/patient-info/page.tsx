"use client";

import { ShieldCheck, PhoneCall, AlertCircle, Lock, FileText } from "lucide-react";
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
      <section className="bg-[#062C2B] text-white py-12">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-2">
              Clause 13 Charter • Trilingual Display
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">{ui.patientInfo.title}</h1>
            <p className="text-sm text-teal-100/90 mt-2 max-w-2xl">{ui.patientInfo.subtitle}</p>
          </div>
          <div className="rounded-full bg-white p-1 shadow-lg w-fit">
            <LanguageSwitcher compact />
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-10">

        {/* 11-Point Patients' Rights Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          {PATIENT_RIGHTS.map((r) => (
            <div
              key={r.num}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-700 text-xs font-bold text-white">
                  {r.num}
                </span>
                <h2 className="text-sm font-bold text-slate-900">{r[lang].title}</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{r[lang].desc}</p>
            </div>
          ))}
        </div>

        {/* Supporting Policy Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 mb-2">
              <FileText className="h-5 w-5 text-teal-700" />
              {ui.patientInfo.billingTitle}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every patient receives a detailed itemized bill showing each consultation, investigation, procedure, room day, and medicine charge. Except in emergencies, any extra procedure or complication requiring additional charges is explained in advance with a written estimate and patient/attendant consent.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 mb-2">
              <PhoneCall className="h-5 w-5 text-teal-700" />
              {ui.patientInfo.grievanceTitle}
            </h3>
            <p className="text-sm text-slate-700 font-semibold">
              {settings.grievance_officer_name}
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Phone: <a href={`tel:${settings.grievance_officer_phone}`} className="font-semibold text-teal-700 hover:underline">{settings.grievance_officer_phone}</a>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              A physical complaint register is also maintained at the main reception desk.
            </p>
          </div>

          <div id="privacy" className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 mb-2">
              <Lock className="h-5 w-5 text-teal-700" />
              {ui.patientInfo.privacyTitle}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              This website collects only minimal enquiry details (name, phone number, and general message). It never asks for medical report uploads, prescriptions, or sensitive health history on a public web form.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-rose-900 mb-2">
              <AlertCircle className="h-5 w-5 text-rose-600" />
              {ui.patientInfo.emergencyTitle}
            </h3>
            <p className="text-sm text-rose-900/90 leading-relaxed">
              This website does not provide medical diagnosis or emergency triage. For chest pain, breathing trouble, stroke symptoms, or severe injury, call{" "}
              <a href={`tel:${settings.emergency_phone}`} className="font-bold underline">
                {settings.emergency_phone}
              </a>{" "}
              or visit the nearest Emergency / Casualty department immediately.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-600 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" />
          Note: All clinic policies, doctor credentials, and translations on a live hospital website must be reviewed and signed off by the hospital management.
        </div>
      </div>
    </PublicShell>
  );
}
