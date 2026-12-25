"use client";

import Link from "next/link";
import { Hospital, PhoneCall, Mail, MapPin, ShieldCheck } from "lucide-react";
import { useHospital } from "./HospitalProvider";
import { getUI } from "@/lib/i18n";
import { pickLang } from "@/lib/utils";

export function Footer() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const name = pickLang(settings as unknown as Record<string, unknown>, "name", lang);
  const address = pickLang(settings as unknown as Record<string, unknown>, "address", lang);

  return (
    <footer className="no-print border-t border-slate-200 bg-slate-900 text-slate-300 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
                <Hospital className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-white">{name}</p>
                <p className="text-xs text-teal-300">{settings.category_label}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md mb-3 flex items-start gap-2">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-teal-400" />
              {address}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <PhoneCall className="h-4 w-4 text-teal-400" />
                {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Mail className="h-4 w-4 text-teal-400" />
                {settings.email}
              </a>
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
              Reg. No.: {settings.registration_no}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">{ui.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">{ui.nav.about}</Link></li>
              <li><Link href="/doctors" className="hover:text-white">{ui.nav.doctors}</Link></li>
              <li><Link href="/services" className="hover:text-white">{ui.nav.services}</Link></li>
              <li><Link href="/contact" className="hover:text-white">{ui.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">{ui.footer.transparency}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/rates" className="text-teal-300 hover:text-white font-medium">{ui.nav.rates}</Link></li>
              <li><Link href="/patient-info" className="hover:text-white">{ui.nav.rights}</Link></li>
              <li><Link href="/patient-info#privacy" className="hover:text-white">{ui.patientInfo.privacyTitle}</Link></li>
              <li><Link href="/admin" className="hover:text-white">{ui.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row gap-2 justify-between">
          <p>{ui.footer.emergencyNote}</p>
          <p>{ui.footer.rightsNote}</p>
        </div>
        <div className="mt-3 rounded-lg bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-[11px] text-amber-200 text-center">
          {ui.demoBanner}
        </div>
      </div>
    </footer>
  );
}
