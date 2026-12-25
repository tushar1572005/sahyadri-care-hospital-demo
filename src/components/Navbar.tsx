"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Hospital,
  Menu,
  X,
  PhoneCall,
  Lock,
  AlertTriangle,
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

  const hospitalName = pickLang(settings as unknown as Record<string, unknown>, "name", lang);

  const links = [
    { href: "/", label: ui.nav.home },
    { href: "/rates", label: ui.nav.rates, highlight: true },
    { href: "/doctors", label: ui.nav.doctors },
    { href: "/services", label: ui.nav.services },
    { href: "/patient-info", label: ui.nav.rights },
    { href: "/about", label: ui.nav.about },
    { href: "/contact", label: ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 no-print bg-white shadow-sm">
      {/* Demo Disclaimer Strip */}
      <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-center text-[11px] sm:text-xs text-amber-900">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
          {ui.demoBanner}
        </span>
      </div>

      {/* Emergency Top Bar */}
      <div className="bg-slate-900 text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-3">
            <a
              href={`tel:${settings.emergency_phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-rose-300 hover:text-rose-200"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {ui.emergencyLabel}: {settings.emergency_phone}
            </a>
            <span className="hidden md:inline text-slate-400">
              | {settings.category_label}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-teal-300 hover:text-white font-medium transition-colors"
            >
              <Lock className="h-3 w-3" />
              {ui.nav.admin}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-700 text-white shadow-sm">
            <Hospital className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm sm:text-base font-bold text-slate-900 leading-tight">
              {hospitalName}
            </p>
            <p className="truncate text-[11px] text-teal-700 font-medium">
              {settings.city}, Maharashtra • {settings.bed_count} Beds
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal-50 text-teal-800 font-semibold"
                    : item.highlight
                      ? "text-teal-700 hover:bg-teal-50 font-semibold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher compact />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Language Bar */}
      <div className="sm:hidden border-t border-slate-100 px-4 py-2 flex justify-center bg-slate-50/70">
        <LanguageSwitcher compact />
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-4 pt-2 shadow-lg">
          <nav className="flex flex-col gap-1">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-teal-50 text-teal-800 font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white"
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
