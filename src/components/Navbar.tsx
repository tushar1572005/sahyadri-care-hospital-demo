"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useHospital } from "./HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
    <header className="sticky top-0 z-40 no-print bg-white">
      {/* Slim Institutional Navy Utility Bar */}
      <div className="bg-[#052049] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2 text-[11px]">
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={`tel:${settings.emergency_phone}`}
              className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-white hover:underline underline-offset-2"
            >
              <Phone className="h-3 w-3 text-[#7DD3FC]" />
              {ui.emergencyLabel}: {settings.emergency_phone}
            </a>
            <span className="hidden md:inline text-white/55">|</span>
            <span className="hidden md:inline text-white/80">
              {settings.category_label} · {settings.city}, Maharashtra
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-white/70">
              Demo Site — Sample Data
            </span>
            <Link
              href="/admin"
              className="font-semibold text-white hover:text-[#7DD3FC] transition-colors border-b border-white/40 hover:border-[#7DD3FC] pb-px"
            >
              {ui.nav.admin}
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Masthead */}
      <div className="border-b border-[#D4D8DD] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-4">
          <Link href="/" className="flex items-center gap-3 min-w-0 group">
            {/* Clean architectural medical cross mark */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#052049] text-white">
              <span className="relative block h-4 w-4">
                <span className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-white" />
                <span className="absolute top-1/2 left-0 h-[3px] w-4 -translate-y-1/2 bg-white" />
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-display truncate text-lg sm:text-xl font-semibold text-[#052049] leading-none">
                {hospitalName}
              </p>
              <p className="truncate text-[10px] text-[#526071] font-medium uppercase tracking-[0.14em] mt-1">
                Multi-Specialty Medical Center · {settings.bed_count} Beds
              </p>
            </div>
          </Link>

          {/* Desktop Navigation — clean hairline bottom underline */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 text-[13px] font-medium transition-colors border-b-2 ${
                    active
                      ? "border-[#052049] text-[#052049] font-semibold"
                      : "border-transparent text-[#374151] hover:text-[#052049] hover:border-[#006BE9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <Link
              href="/rates"
              className="hidden sm:inline-flex items-center bg-[#052049] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#006BE9] transition-colors"
            >
              {ui.nav.rates}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden border border-[#C7CCD3] p-2 text-[#052049] hover:bg-[#F4F5F7]"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Language Bar */}
        <div className="md:hidden border-t border-[#E5E7EB] px-4 py-2 flex items-center justify-between gap-2 bg-[#F4F5F7]">
          <LanguageSwitcher />
          <Link
            href="/rates"
            className="sm:hidden bg-[#052049] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white"
          >
            {ui.nav.rates}
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-b border-[#D4D8DD] bg-white px-4 pb-5 pt-2">
          <nav className="flex flex-col divide-y divide-[#ECEFF2]">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-[#1A1F2B] hover:text-[#006BE9]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/rates"
              onClick={() => setOpen(false)}
              className="w-full text-center bg-[#052049] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              {ui.cta.viewRates}
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="w-full text-center border border-[#052049] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#052049]"
            >
              {ui.nav.admin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
