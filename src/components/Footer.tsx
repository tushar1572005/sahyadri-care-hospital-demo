"use client";

import Link from "next/link";
import { useHospital } from "./HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";

export function Footer() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const name = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const address = pickLang(settings as unknown as Record<string, unknown>, "address", lang);

  return (
    <footer className="no-print bg-[#052049] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-[#052049]">
                <span className="relative block h-4 w-4">
                  <span className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-[#052049]" />
                  <span className="absolute top-1/2 left-0 h-[3px] w-4 -translate-y-1/2 bg-[#052049]" />
                </span>
              </div>
              <p className="font-display text-xl font-semibold text-white">{name}</p>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {address}
            </p>
            <div className="mt-4 space-y-1 text-sm text-white/85">
              <p>
                Main Desk:{" "}
                <a href={`tel:${settings.phone}`} className="underline underline-offset-2 hover:text-[#7DD3FC]">
                  {settings.phone}
                </a>
              </p>
              <p>
                24×7 Emergency:{" "}
                <a href={`tel:${settings.emergency_phone}`} className="font-semibold text-white underline underline-offset-2 hover:text-[#7DD3FC]">
                  {settings.emergency_phone}
                </a>
              </p>
              <p className="text-xs text-white/65 pt-2">
                Registration No.: {settings.registration_no}
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 mb-4">
              {ui.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li><Link href="/about" className="hover:underline underline-offset-4">{ui.nav.about}</Link></li>
              <li><Link href="/doctors" className="hover:underline underline-offset-4">{ui.nav.doctors}</Link></li>
              <li><Link href="/services" className="hover:underline underline-offset-4">{ui.nav.services}</Link></li>
              <li><Link href="/contact" className="hover:underline underline-offset-4">{ui.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60 mb-4">
              {ui.footer.transparency}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li><Link href="/rates" className="font-semibold text-white hover:underline underline-offset-4">{ui.nav.rates}</Link></li>
              <li><Link href="/patient-info" className="hover:underline underline-offset-4">{ui.nav.rights}</Link></li>
              <li><Link href="/patient-info#privacy" className="hover:underline underline-offset-4">{ui.patientInfo.privacyTitle}</Link></li>
              <li><Link href="/admin" className="hover:underline underline-offset-4">{ui.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-xs text-white/65 flex flex-col sm:flex-row gap-2 justify-between">
          <p>{ui.footer.emergencyNote}</p>
          <p>{ui.footer.rightsNote}</p>
        </div>
        <p className="mt-3 text-[11px] text-white/50">{ui.demoBanner}</p>
      </div>
    </footer>
  );
}
