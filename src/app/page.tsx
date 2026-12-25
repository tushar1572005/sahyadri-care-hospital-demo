"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search, Plus, Minus } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { buildWhatsAppLink, formatINR, pickLang } from "@/lib/utils";
import { TPA_PARTNERS } from "@/lib/seed-data";

const INFRA_ITEMS = [
  {
    img: "/images/radiology-mri.jpg",
    kicker: "Radiology & Imaging",
    title: "Digital X-Ray, CT & 2D Echo",
    desc: "Low-dose digital imaging interpreted by consultant radiologists with same-day reporting.",
    href: "/rates?dept=radiology",
  },
  {
    img: "/images/diagnostic-lab.jpg",
    kicker: "Pathology Laboratory",
    title: "Automated Blood & Biochemistry",
    desc: "Full diagnostic panels — CBC, thyroid, lipid, liver, kidney & infectious disease testing.",
    href: "/rates?dept=pathology",
  },
  {
    img: "/images/icu-facility.jpg",
    kicker: "Critical Care",
    title: "10-Bed Intensive Care Unit",
    desc: "Continuous cardiac monitoring, central oxygen supply & round-the-clock critical care nursing.",
    href: "/rates?dept=wards",
  },
  {
    img: "/images/hospital-room.jpg",
    kicker: "Inpatient Care",
    title: "Private Rooms & General Wards",
    desc: "Quiet, sunlit recovery spaces with published per-day nursing and room charges.",
    href: "/rates?dept=wards",
  },
];

const CARE_STEPS = [
  {
    num: "01",
    title: "Review Published Rates",
    desc: "Compare consultations, lab tests, imaging & room charges openly in Marathi, Hindi, or English.",
  },
  {
    num: "02",
    title: "Contact the Desk",
    desc: "Call reception or send a pre-filled WhatsApp enquiry to verify doctor availability.",
  },
  {
    num: "03",
    title: "Receive a Written Estimate",
    desc: "Before non-emergency procedures or additional charges, review a written cost estimate.",
  },
  {
    num: "04",
    title: "Itemized Bill & Records",
    desc: "Every visit concludes with a detailed itemized bill, discharge summary & report copies.",
  },
];

const FAQS = [
  {
    q: "Do the online rates match the printed board at reception?",
    a: "Yes. Every published service is stored once in a central database that drives both this website and the printable A4 notice board — so online and physical prices remain identical across Marathi, Hindi, and English.",
  },
  {
    q: "Does sending a WhatsApp message confirm my appointment?",
    a: "No. It opens a pre-filled enquiry message to our front desk. Hospital staff confirm the doctor's schedule and time slot manually.",
  },
  {
    q: "Are deposits required before emergency stabilization?",
    a: "In emergencies, immediate stabilization and life-saving care take priority before financial formalities.",
  },
  {
    q: "How do hospital staff update prices?",
    a: "Staff log into the protected portal to draft price updates side by side in all three languages. The Medical Director reviews and approves publication, and every change is logged in an audit trail.",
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

  const tabRates = publishedRates.filter((item) => {
    const dept = departments.find((d) => d.id === item.department_id);
    return dept?.slug === activeDeptSlug;
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/rates?q=${encodeURIComponent(q)}` : "/rates");
  };

  return (
    <PublicShell>
      {/* ==================== EDITORIAL SPLIT HERO ==================== */}
      <section className="relative border-b border-[#D4D8DD] bg-[#052049] text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          {/* Left Navy Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center px-4 sm:px-8 lg:px-10 py-14 sm:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-4">
              {settings.city}, Maharashtra · {settings.bed_count}-Bed Medical Center
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-white">
              {name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              {tagline}
            </p>
            <p className="mt-3 text-sm text-white/70 leading-relaxed max-w-lg">
              {ui.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/rates"
                className="inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#052049] hover:bg-[#E6F0FA] transition-colors"
              >
                {ui.cta.viewRates}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-white/10 transition-colors"
              >
                {ui.cta.whatsappEnquiry}
              </a>
            </div>
          </div>

          {/* Right Untouched Clean Hospital Photograph */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[420px] lg:min-h-full bg-[#0A2D60]">
            <img
              src="/images/hero-hospital.jpg"
              alt={name}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ==================== FLAT QUICK-SEARCH & ACTION BAR ==================== */}
      <section className="border-b border-[#D4D8DD] bg-[#F4F5F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
          <div className="grid gap-4 lg:grid-cols-12 items-center">
            <form onSubmit={handleSearch} className="lg:col-span-6 flex border border-[#B8BFC8] bg-white">
              <div className="flex items-center pl-3.5 text-[#526071]">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={ui.rates.searchPlaceholder}
                className="w-full px-3 py-2.5 text-sm text-[#1A1F2B] outline-none placeholder:text-[#6B7280]"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#052049] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#006BE9] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.06em]">
              <Link href="/rates" className="text-[#052049] hover:text-[#006BE9] transition-colors">
                {ui.nav.rates} →
              </Link>
              <Link href="/doctors" className="text-[#052049] hover:text-[#006BE9] transition-colors">
                {ui.nav.doctors} →
              </Link>
              <Link href="/patient-info" className="text-[#052049] hover:text-[#006BE9] transition-colors">
                {ui.nav.rights} →
              </Link>
              <a href={`tel:${settings.emergency_phone}`} className="text-[#B91C1C] hover:underline">
                Emergency: {settings.emergency_phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EDITORIAL SPLIT: CARE & TRANSPARENCY ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 border-b border-[#E2E6EA]">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <img
              src="/images/consultation.jpg"
              alt="Doctor consulting with a patient and family member"
              className="w-full aspect-[3/2] object-cover"
            />
            <p className="mt-2.5 text-xs text-[#64748B]">
              Clear diagnosis, treatment options, and written cost estimates discussed openly before care begins.
            </p>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-3">
              Institutional Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#052049] leading-tight">
              Transparent pricing and verified medical credentials, published openly.
            </h2>
            <p className="mt-4 text-[15px] text-[#4A5568] leading-relaxed">
              Designed around Maharashtra&apos;s Clinical Establishments Bill, 2026 (Clause 11 &amp; 13), our public portal lists principal rates in Marathi, Hindi, and English alongside practitioner registration numbers and our 11-point Patients&apos; Rights Charter.
            </p>

            {/* Hairline Stat Row */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#D4D8DD] pt-6">
              {[
                { val: `${settings.bed_count}`, label: "Beds" },
                { val: `${activeDoctors.length}`, label: "Specialists" },
                { val: `${publishedRates.length}`, label: "Listed Rates" },
                { val: "24×7", label: "Emergency" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-medium text-[#052049] tabular-nums">
                    {s.val}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-[#526071] mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/about" className="editorial-link text-sm">
                About Our Hospital &amp; Registration
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== FACILITIES & CLINICAL INFRASTRUCTURE (CLEAN 4-COL GRID) ==================== */}
      <section className="bg-[#F4F5F7] border-b border-[#D4D8DD] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C7CCD3] mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
                Clinical Infrastructure
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#052049]">
                Departments &amp; Facilities
              </h2>
            </div>
            <Link href="/services" className="editorial-link text-sm w-fit">
              All Departments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <Link href={item.href} className="group block h-full border-t-2 border-[#052049] pt-4">
                  <div className="overflow-hidden aspect-[4/3] bg-white mb-4">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#058488] mb-1.5">
                    {item.kicker}
                  </p>
                  <h3 className="font-display text-xl font-medium text-[#052049] group-hover:text-[#006BE9] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#052049] group-hover:text-[#006BE9]">
                    View Published Rates
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== EDITORIAL RATE DIRECTORY PREVIEW ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 border-b border-[#E2E6EA]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
              Marathi · हिन्दी · English
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#052049]">
              {ui.rates.title}
            </h2>
          </div>
          <Link href="/rates" className="editorial-link text-sm w-fit">
            Full Searchable &amp; Printable Rate Card ({publishedRates.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Underline Tab Bar (no bubble pills!) */}
        <div className="flex flex-wrap gap-6 border-b border-[#D4D8DD] mb-6">
          {departments
            .filter((d) => d.is_active)
            .map((dept) => {
              const active = activeDeptSlug === dept.slug;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setActiveDeptSlug(dept.slug)}
                  className={`pb-3 text-sm font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                    active
                      ? "border-[#052049] text-[#052049] font-semibold"
                      : "border-transparent text-[#526071] hover:text-[#052049]"
                  }`}
                >
                  {pickLang(dept as unknown as Record<string, unknown>, "name", lang)}
                </button>
              );
            })}
        </div>

        {/* Clean Hairline Ledger List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#052049] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#526071]">
                <th className="py-3 pr-4">{ui.rates.codeCol}</th>
                <th className="py-3 pr-4">{ui.rates.serviceCol}</th>
                <th className="py-3 pr-4 hidden sm:table-cell">{ui.rates.unitCol}</th>
                <th className="py-3 text-right">{ui.rates.priceCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EA] text-sm">
              {tabRates.map((item) => (
                <tr key={item.id} className="hover:bg-[#F4F5F7] transition-colors">
                  <td className="py-3.5 pr-4 font-mono text-xs text-[#64748B] whitespace-nowrap">
                    {item.code}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="font-semibold text-[#1A1F2B]">
                      {pickLang(item as unknown as Record<string, unknown>, "name", lang)}
                    </span>
                    <span className="block text-xs text-[#64748B] mt-0.5">
                      {item.name_mr} · {item.name_hi}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-[#526071] hidden sm:table-cell whitespace-nowrap">
                    {pickLang(item as unknown as Record<string, unknown>, "unit", lang)}
                  </td>
                  <td className="py-3.5 text-right font-semibold text-[#052049] tabular-nums whitespace-nowrap">
                    {formatINR(item.price_inr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================== FACULTY / DOCTORS DIRECTORY (CLEAN UNTOUCHED PORTRAITS) ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 border-b border-[#E2E6EA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C7CCD3] mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
              Medical Faculty
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#052049]">
              {ui.home.doctorsTitle}
            </h2>
          </div>
          <Link href="/doctors" className="editorial-link text-sm w-fit">
            View All Specialists ({activeDoctors.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {activeDoctors.slice(0, 3).map((doc, idx) => (
            <Reveal key={doc.id} delay={idx * 60}>
              <article className="group flex flex-col h-full">
                {/* Clean untouched portrait — ZERO badges or overlays covering faces */}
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
                <div className="border-t border-[#D4D8DD] pt-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#058488]">
                      {doc.experience_years} {ui.doctors.exp}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#052049] mt-1">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-medium text-[#374151] mt-0.5">
                      {pickLang(doc as unknown as Record<string, unknown>, "designation", lang)}
                    </p>
                    <p className="text-xs text-[#526071] mt-2">{doc.qualification}</p>
                    <p className="text-xs font-mono text-[#64748B] mt-0.5">
                      {ui.doctors.regNo}: {doc.registration_no}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#ECEFF2]">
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
          ))}
        </div>
      </section>

      {/* ==================== 4-STEP PATIENT PROCESS ==================== */}
      <section className="bg-[#F4F5F7] border-b border-[#D4D8DD] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
              Patient Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#052049]">
              What to expect before, during, and after your visit.
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_STEPS.map((s) => (
              <div key={s.num} className="border-t-2 border-[#052049] pt-4">
                <p className="font-mono text-xs font-semibold text-[#058488] mb-2">{s.num}</p>
                <h3 className="font-display text-xl font-medium text-[#052049]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INSURANCE & FAQ ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
              Cashless Desk
            </p>
            <h2 className="font-display text-3xl font-normal text-[#052049] mb-4">
              {ui.home.tpaTitle}
            </h2>
            <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
              Present your health insurance card and ID proof at admission for pre-authorization assistance and written estimates.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#D4D8DD] pt-5 text-sm font-medium text-[#1A1F2B]">
              {TPA_PARTNERS.map((tpa) => (
                <div key={tpa} className="py-1 border-b border-[#ECEFF2]">
                  {tpa}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#058488] mb-2">
              Information
            </p>
            <h2 className="font-display text-3xl font-normal text-[#052049] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="border-t border-[#C7CCD3] divide-y divide-[#D4D8DD]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#052049] hover:text-[#006BE9] transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#052049]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#526071]" />
                      )}
                    </button>
                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="pb-4 text-sm text-[#4A5568] leading-relaxed max-w-2xl">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
