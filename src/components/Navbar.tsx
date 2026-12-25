"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Hospital,
  Menu,
  X,
  PhoneCall,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useHospital } from "./HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hospitalName = pickLang(settings as unknown as Record<string, unknown>, "name", lang);

  const links = [
    { href: "/", label: ui.nav.home },
    { href: "/services", label: ui.nav.services },
    { href: "/doctors", label: ui.nav.doctors },
    { href: "/patient-info", label: ui.nav.rights },
    { href: "/about", label: ui.nav.about },
    { href: "/contact", label: ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Slim Top Utility Strip (Emergency + Demo + Staff Portal) */}
      <div className="bg-[#052A29] text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={`tel:${settings.emergency_phone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 hover:bg-rose-500 px-2.5 py-0.5 font-semibold text-white transition-colors"
            >
              <PhoneCall className="h-3 w-3" />
              {ui.emergencyLabel}: {settings.emergency_phone}
            </a>
            <span className="hidden md:inline-flex items-center gap-1 text-teal-200/90">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
              {settings.category_label} • {settings.city}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline rounded-full bg-amber-400/15 border border-amber-300/30 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
              DEMO • SAMPLE DATA
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-teal-200 hover:text-white font-semibold transition-colors"
            >
              <Lock className="h-3 w-3" />
              {ui.nav.admin}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Frosted-Glass Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-md shadow-slate-900/5 border-b border-slate-200/80"
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/60"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#062C2B] to-[#0D9488] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Hospital className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm sm:text-base font-extrabold text-[#062C2B] leading-tight tracking-tight">
                {hospitalName}
              </p>
              <p className="truncate text-[10.5px] text-teal-700 font-semibold uppercase tracking-wider">
                Multi-Specialty Care • {settings.bed_count} Beds
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-all ${
                    active
                      ? "bg-teal-50 text-[#062C2B] font-bold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageSwitcher compact />
            </div>
            <Link
              href="/rates"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#062C2B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0B5D56] transition-all hover:shadow-md"
            >
              {ui.nav.rates}
              <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Language Switcher */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center justify-between gap-2 bg-[#F4F8F7]">
          <LanguageSwitcher compact />
          <Link
            href="/rates"
            className="sm:hidden inline-flex items-center gap-1 rounded-full bg-[#062C2B] px-3 py-1.5 text-[11px] font-bold text-white"
          >
            {ui.nav.rates}
            <ArrowRight className="h-3 w-3 text-teal-300" />
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-xl animate-fade-up">
          <nav className="flex flex-col gap-1">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-teal-50 text-[#062C2B] font-bold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/rates"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B5D56] px-4 py-3 text-sm font-bold text-white"
            >
              {ui.cta.viewRates}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Lock className="h-4 w-4" />
              {ui.nav.admin}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
