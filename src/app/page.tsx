"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  FileText,
  Stethoscope,
  MessageCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Search,
  ChevronDown,
  BedDouble,
  PhoneCall,
  Sparkles,
  HeartPulse,
  Building2,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { buildWhatsAppLink, formatINR, pickLang } from "@/lib/utils";
import { TPA_PARTNERS } from "@/lib/seed-data";

const INFRA_CARDS = [
  {
    img: "/images/radiology-mri.jpg",
    tag: "Radiology & Imaging",
    title: "Digital X-Ray, CT & 2D Echo",
    desc: "Precision low-dose imaging with same-day specialist reporting.",
    href: "/rates?dept=radiology",
  },
  {
    img: "/images/diagnostic-lab.jpg",
    tag: "Automated Pathology",
    title: "NABL-Ready Diagnostic Lab",
    desc: "CBC, thyroid, lipid, liver & kidney panels under one roof.",
    href: "/rates?dept=pathology",
  },
  {
    img: "/images/icu-facility.jpg",
    tag: "Critical Care",
    title: "10-Bed Modern ICU",
    desc: "24×7 cardiac monitoring, central oxygen & trained nursing.",
    href: "/rates?dept=wards",
  },
  {
    img: "/images/hospital-room.jpg",
    tag: "In-Patient Comfort",
    title: "Private Deluxe & General Wards",
    desc: "Sunlit hygienic recovery rooms with transparent per-day rates.",
    href: "/rates?dept=wards",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Check Trilingual Rates",
    desc: "Browse consultations, tests, scans & room charges openly in Marathi, Hindi, or English.",
  },
  {
    step: "02",
    title: "Enquire on WhatsApp",
    desc: "Send a quick pre-filled enquiry to confirm doctor timings — no account needed.",
  },
  {
    step: "03",
    title: "Written Estimate First",
    desc: "For non-emergency procedures or extra tests, get a clear estimate & consent before charging.",
  },
  {
    step: "04",
    title: "Itemized Bill & Records",
    desc: "Leave with a detailed break-up bill, discharge card & full copies of your reports.",
  },
];

const FAQS = [
  {
    q: "Are the rates shown on this website the same as at the hospital reception?",
    a: "Yes. Every published service is stored once in our central database and feeds both this website and the printable A4 notice board at reception — ensuring Marathi, Hindi, English, and wall rates stay identical.",
  },
  {
    q: "Is clicking 'Enquire on WhatsApp' a confirmed appointment?",
    a: "No — it opens a convenient pre-filled WhatsApp message to our front desk. Our staff confirms your preferred doctor and time slot manually.",
  },
  {
    q: "Do you offer emergency care before taking a deposit?",
    a: "In life-threatening emergencies, immediate stabilization care is prioritized first in line with patient safety protocols.",
  },
  {
    q: "Can hospital staff update prices easily without calling a developer?",
    a: "Yes! Authorized staff sign in to the protected Staff Portal, draft rate changes in Marathi, Hindi & English side by side, and the Medical Director approves & publishes them with a complete audit log.",
  },
];

export default function HomePage() {
  const { lang, settings, departments, rates, doctors } = useHospital();
  const ui = getUI(lang);
  const router = useRouter();

  const [heroSearch, setHeroSearch] = useState("");
  const [activeDeptSlug, setActiveDeptSlug] = useState("opd");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const name = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const tagline = pickLang(settings as unknown as Record<string, unknown>, "tagline", lang);

  const publishedRates = rates.filter((r) => r.status === "published");
  const activeDoctors = doctors.filter((d) => d.is_active);
  const waHref = buildWhatsAppLink(settings.whatsapp_number, settings.name_en);

  const filteredTabRates = publishedRates.filter((item) => {
    const dept = departments.find((d) => d.id === item.department_id);
    return dept?.slug === activeDeptSlug;
  });

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/rates?q=${encodeURIComponent(q)}` : "/rates");
  };

  return (
    <PublicShell>
      {/* ==================== FULL-BLEED HOSPITAL HERO ==================== */}
      <section className="relative bg-[#052A29] text-white overflow-hidden">
        <div className="relative min-h-[540px] sm:min-h-[600px] flex items-center">
          {/* Background Image with Slow Ken Burns */}
          <img
            src="/images/hero-hospital.jpg"
            alt={name}
            className="absolute inset-0 h-full w-full object-cover object-center animate-ken-burns"
          />
          {/* Deep Editorial Gradient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#052A29]/95 via-[#062C2B]/80 to-[#062C2B]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#052A29] via-transparent to-transparent opacity-80" />

          <div className="relative mx-auto w-full max-w-7xl px-4 pt-14 pb-28 sm:pt-20 sm:pb-32">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/10 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-teal-200 mb-5">
                  <Sparkles className="h-3.5 w-3.5 text-teal-300" />
                  {ui.home.badge}
                </span>

                <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                  {name.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="text-teal-300">
                    {name.split(" ").slice(-1).join(" ")}
                  </span>
                </h1>

                <p className="animate-fade-up-delay-2 mt-3 text-base sm:text-lg font-medium text-teal-100/95">
                  {tagline}
                </p>

                <p className="animate-fade-up-delay-2 mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
                  {ui.home.heroSubtitle}
                </p>

                <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/rates"
                    className="group inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-extrabold text-[#052A29] shadow-lg shadow-teal-950/30 hover:bg-white transition-all hover:scale-[1.02]"
                  >
                    <FileText className="h-4 w-4" />
                    {ui.cta.viewRates}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-300" />
                    {ui.cta.whatsappEnquiry}
                  </a>
                </div>
              </div>

              {/* Right Floating Glass Credential Pills (Dentivo + ClinicDemo001 inspired) */}
              <div className="hidden lg:flex lg:col-span-5 flex-col items-end gap-4">
                <div className="animate-float-slow rounded-2xl border border-white/20 bg-white/12 backdrop-blur-xl px-5 py-4 shadow-2xl max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-300 text-[#052A29]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-teal-200 font-bold">
                        Clause 11 Ready
                      </p>
                      <p className="text-sm font-bold text-white">
                        मराठी • हिन्दी • English Rates
                      </p>
                    </div>
                  </div>
                </div>

                <div className="animate-float-slow-alt mr-10 rounded-2xl border border-white/20 bg-white/12 backdrop-blur-xl px-5 py-4 shadow-2xl max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500 text-white">
                      <HeartPulse className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-rose-200 font-bold">
                        24×7 Emergency &amp; ICU
                      </p>
                      <p className="text-sm font-bold text-white">
                        {settings.bed_count} Beds • {settings.city}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OVERLAPPING QUICK-ACTION & SEARCH BAR ==================== */}
      <section className="relative z-20 -mt-14 mx-auto max-w-6xl px-4">
        <div className="rounded-3xl bg-white p-4 sm:p-5 shadow-2xl shadow-teal-950/10 border border-slate-200/80">
          <div className="grid gap-4 lg:grid-cols-12 items-center">
            <form onSubmit={handleHeroSearch} className="lg:col-span-6 flex items-center gap-2 rounded-2xl bg-[#F4F8F7] border border-slate-200 px-3.5 py-2 focus-within:border-teal-600 focus-within:bg-white transition-colors">
              <Search className="h-5 w-5 text-teal-700 shrink-0" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={ui.rates.searchPlaceholder}
                className="w-full bg-transparent text-sm outline-none text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#062C2B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B5D56] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: ui.nav.rates, href: "/rates", icon: FileText },
                { label: ui.nav.doctors, href: "/doctors", icon: Stethoscope },
                { label: ui.nav.rights, href: "/patient-info", icon: ShieldCheck },
                { label: "Emergency", href: `tel:${settings.emergency_phone}`, icon: PhoneCall, urgent: true },
              ].map((action) => {
                const classes = `flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition-all ${
                  action.urgent
                    ? "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-600 hover:text-white"
                    : "bg-[#F4F8F7] text-[#062C2B] border border-slate-200/80 hover:border-teal-500 hover:bg-teal-50"
                }`;
                return action.urgent ? (
                  <a key={action.label} href={action.href} className={classes}>
                    <action.icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{action.label}</span>
                  </a>
                ) : (
                  <Link key={action.label} href={action.href} className={classes}>
                    <action.icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{action.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SPLIT ABOUT & TRUST STATS ==================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10 aspect-[4/3]">
                <img
                  src="/images/consultation.jpg"
                  alt="Doctor consulting with family"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 px-5 py-3.5 shadow-xl flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Reg. No. Verified
                  </p>
                  <p className="text-xs font-extrabold text-slate-900 font-mono">
                    {settings.registration_no}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700 mb-2">
              Honest Healthcare • {settings.city}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Clear Answers Before{" "}
              <span className="text-teal-700">Every Treatment.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              We believe families deserve clarity, not surprise bills. From doctor qualifications and medical registration numbers to published Marathi, Hindi, and English rates — everything is openly visible before you walk through our doors.
            </p>

            {/* 2x2 Minimal Metric Tiles */}
            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                { val: `${settings.bed_count}`, suffix: "+", label: ui.home.stats.beds },
                { val: `${activeDoctors.length}`, suffix: "+", label: ui.home.stats.doctors },
                { val: `${publishedRates.length}`, suffix: "", label: ui.home.stats.rates },
                { val: "24", suffix: "×7", label: ui.home.stats.emergency },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#DCE7E5] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#062C2B] tabular-nums">
                    {m.val}
                    <span className="text-teal-600">{m.suffix}</span>
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== DARK-MODE INFRASTRUCTURE & EQUIPMENT BAND ==================== */}
      <section className="bg-[#062C2B] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-2">
                  Modern Facilities &amp; Equipment
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Equipped for Precision.{" "}
                  <span className="text-teal-300">Designed for Comfort.</span>
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-white/5 px-5 py-2.5 text-xs font-bold text-teal-200 hover:bg-teal-400 hover:text-[#052A29] transition-all w-fit"
              >
                Explore All Departments
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_CARDS.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 80}>
                <Link
                  href={card.href}
                  className="group block h-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-300/50 hover:bg-white/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062C2B]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#052A29]/80 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-white mb-1.5">{card.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {card.desc}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-300 group-hover:text-white transition-colors">
                      View Rates
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE TRILINGUAL RATE EXPLORER ==================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700 mb-2">
                Transparent Pricing Preview
              </p>
              <h2 className="text-3xl font-extrabold text-slate-900">
                {ui.rates.title}
              </h2>
            </div>
            <Link
              href="/rates"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#062C2B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B5D56] transition-all w-fit"
            >
              {ui.cta.viewRates} ({publishedRates.length})
              <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
            </Link>
          </div>

          {/* Department Pill Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {departments
              .filter((d) => d.is_active)
              .map((dept) => {
                const active = activeDeptSlug === dept.slug;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDeptSlug(dept.slug)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-teal-700 text-white shadow-md shadow-teal-900/15"
                        : "bg-white border border-slate-200 text-slate-700 hover:border-teal-400"
                    }`}
                  >
                    {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                  </button>
                );
              })}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTabRates.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#DCE7E5] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                    {item.code}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                    {pickLang(item as unknown as Record<string, unknown>, "name", lang)}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {pickLang(item as unknown as Record<string, unknown>, "unit", lang)}
                  </p>
                </div>
                <p className="shrink-0 text-xl font-extrabold text-[#062C2B] tabular-nums">
                  {formatINR(item.price_inr)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ==================== TALL PORTRAIT DOCTORS SHOWCASE ==================== */}
      <section className="bg-white border-y border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700 mb-2">
                  Medical Leadership
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                  {ui.home.doctorsTitle}
                </h2>
              </div>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-[#062C2B]"
              >
                {ui.home.viewAll} ({activeDoctors.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {activeDoctors.slice(0, 3).map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 90}>
                <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F8F7] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
                    {doc.photo_url ? (
                      <img
                        src={doc.photo_url}
                        alt={doc.name}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-teal-700 to-cyan-800 text-white text-4xl font-extrabold">
                        {doc.initials}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#052A29]/85 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-[#052A29]/75 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] font-bold text-teal-200">
                      {doc.experience_years} {ui.doctors.exp}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-extrabold leading-tight">{doc.name}</h3>
                      <p className="text-xs font-medium text-teal-200 mt-0.5">
                        {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 bg-white">
                    <p className="text-xs font-bold text-slate-800">{doc.qualification}</p>
                    <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {ui.doctors.regNo}: {doc.registration_no}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 flex items-start gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                      {pickLang(doc as unknown as Record<string, unknown>, "timings", lang)}
                    </p>
                    <a
                      href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en, doc.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-xs font-bold text-[#062C2B] hover:bg-[#0B5D56] hover:text-white transition-all"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {ui.doctors.enquire}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4-STEP TRANSPARENT PATIENT JOURNEY ==================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700 mb-2">
              Simple &amp; Honest Process
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Your Transparent Care Journey
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 80}>
              <div className="h-full rounded-2xl border border-[#DCE7E5] bg-white p-6 shadow-sm transition-all hover:border-teal-400 hover:-translate-y-1">
                <span className="text-3xl font-extrabold text-teal-600/35">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================== TPA + FAQ ACCORDION ==================== */}
      <section className="bg-white border-t border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-[#DCE7E5] bg-[#F4F8F7] p-7">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-sm mb-4">
                <Building2 className="h-5 w-5 text-teal-700" />
                {ui.home.tpaTitle}
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {TPA_PARTNERS.map((tpa) => (
                  <span
                    key={tpa}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    {tpa}
                  </span>
                ))}
              </div>
              <div className="rounded-2xl bg-[#062C2B] p-5 text-white">
                <div className="flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <BedDouble className="h-4 w-4" />
                  Cashless Helpdesk
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Bring your policy card &amp; ID proof during admission. Our desk assists with pre-authorization estimates.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700 mb-2">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-slate-200 bg-[#F4F8F7] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm text-slate-900 hover:bg-teal-50/60 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-teal-700 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== GLOWING PRE-FOOTER CTA BAND ==================== */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#062C2B] via-[#0B5D56] to-[#0D9488] px-6 py-12 sm:px-12 text-white shadow-2xl">
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Ready to Check Our Rates or Visit Our Specialists?
                </h2>
                <p className="mt-2 text-sm text-teal-100">
                  View Marathi, Hindi &amp; English rates instantly, print a wall-ready board, or send a quick WhatsApp enquiry.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/rates"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#062C2B] hover:bg-teal-100 transition-all"
                >
                  <FileText className="h-4 w-4" />
                  {ui.nav.rates}
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-md px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PublicShell>
  );
}
