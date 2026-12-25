"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Stethoscope,
  MessageCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Building2,
  Activity,
  HeartPulse,
  Microscope,
  ScanLine,
  BedDouble,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { buildWhatsAppLink, formatINR, pickLang } from "@/lib/utils";
import { TPA_PARTNERS } from "@/lib/seed-data";

const DEPT_ICONS = [Stethoscope, Microscope, ScanLine, HeartPulse, BedDouble];

export default function HomePage() {
  const { lang, settings, departments, rates, doctors } = useHospital();
  const ui = getUI(lang);

  const name = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const tagline = pickLang(settings as unknown as Record<string, unknown>, "tagline", lang);
  const opdHours = pickLang(settings as unknown as Record<string, unknown>, "opd_hours", lang);

  const publishedRates = rates.filter((r) => r.status === "published");
  const activeDoctors = doctors.filter((d) => d.is_active);
  const waHref = buildWhatsAppLink(settings.whatsapp_number, settings.name_en);

  return (
    <PublicShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_top_right,_#2dd4bf_0%,_transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-200 mb-5">
              <ShieldCheck className="h-3.5 w-3.5" />
              {ui.home.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {name}
            </h1>
            <p className="mt-2 text-base sm:text-lg font-medium text-teal-300">
              {tagline}
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              {ui.home.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/rates"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg hover:bg-teal-400 transition-colors"
              >
                <FileText className="h-4 w-4" />
                {ui.cta.viewRates}
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Stethoscope className="h-4 w-4" />
                {ui.cta.findDoctor}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {ui.cta.whatsappEnquiry}
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-300">{ui.cta.bookNote}</p>
          </div>

          {/* Stats Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: ui.home.stats.beds, value: `${settings.bed_count}`, icon: BedDouble },
              { label: ui.home.stats.doctors, value: `${activeDoctors.length}+`, icon: Stethoscope },
              { label: ui.home.stats.rates, value: `${publishedRates.length}`, icon: FileText },
              { label: ui.home.stats.emergency, value: "24×7", icon: Activity },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm p-4"
              >
                <div className="flex items-center gap-2 text-teal-300 text-xs font-medium mb-1">
                  <stat.icon className="h-4 w-4" />
                  {stat.label}
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">{ui.home.whyTitle}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: ui.home.why1Title, desc: ui.home.why1Desc, href: "/rates", icon: FileText },
            { title: ui.home.why2Title, desc: ui.home.why2Desc, href: "/doctors", icon: ShieldCheck },
            { title: ui.home.why3Title, desc: ui.home.why3Desc, href: "/patient-info", icon: CheckCircle2 },
          ].map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-teal-400 hover:shadow-md transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Preview of Rates */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{ui.rates.title}</h2>
              <p className="text-sm text-slate-600 mt-1">{ui.rates.subtitle}</p>
            </div>
            <Link
              href="/rates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              {ui.home.viewAll} ({publishedRates.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publishedRates.slice(0, 6).map((item) => {
              const dept = departments.find((d) => d.id === item.department_id);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                      {dept ? pickLang(dept as unknown as Record<string, unknown>, "name", lang) : item.code}
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {pickLang(item as unknown as Record<string, unknown>, "name", lang)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {pickLang(item as unknown as Record<string, unknown>, "unit", lang)}
                    </p>
                  </div>
                  <p className="shrink-0 text-lg font-extrabold text-slate-900 tabular-nums">
                    {formatINR(item.price_inr)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Departments */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <h2 className="text-2xl font-bold text-slate-900">{ui.home.departmentsTitle}</h2>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800">
            {ui.home.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {departments.filter((d) => d.is_active).map((dept, i) => {
            const Icon = DEPT_ICONS[i % DEPT_ICONS.length];
            return (
              <Link
                key={dept.id}
                href={`/rates?dept=${dept.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-400 hover:shadow-sm transition-all"
              >
                <Icon className="h-6 w-6 text-teal-700 mb-3" />
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {pickLang(dept as unknown as Record<string, unknown>, "description", lang)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="bg-slate-100/80 border-t border-slate-200 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <h2 className="text-2xl font-bold text-slate-900">{ui.home.doctorsTitle}</h2>
            <Link href="/doctors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800">
              {ui.home.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {activeDoctors.slice(0, 3).map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${doc.accent_color} text-white font-bold text-base`}>
                      {doc.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 truncate">{doc.name}</h3>
                      <p className="text-xs font-medium text-teal-700 truncate">
                        {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-700">{doc.qualification}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {ui.doctors.regNo}: {doc.registration_no}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 flex items-start gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                    {pickLang(doc as unknown as Record<string, unknown>, "timings", lang)}
                  </p>
                </div>
                <a
                  href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en, doc.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {ui.doctors.enquire}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TPA Partners & Timings */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-teal-700 font-semibold text-sm mb-3">
            <Building2 className="h-4 w-4" />
            {ui.home.tpaTitle}
          </div>
          <div className="flex flex-wrap gap-2.5 mb-6">
            {TPA_PARTNERS.map((tpa) => (
              <span
                key={tpa}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                {tpa}
              </span>
            ))}
          </div>
          <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-4 w-4 text-teal-600" />
              {opdHours}
            </span>
            <Link href="/contact" className="font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1">
              {ui.nav.contact}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
