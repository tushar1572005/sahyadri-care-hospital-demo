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
    <footer className="no-print bg-[#052A29] text-slate-300 border-t border-teal-900/60">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-slate-950">
                <Hospital className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold text-white text-base">{name}</p>
                <p className="text-xs text-teal-300">{settings.category_label}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300/90 max-w-md mb-4 flex items-start gap-2 leading-relaxed">
              <MapPin className="h-4 w-4 shrink-0 mt-1 text-teal-400" />
              {address}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <PhoneCall className="h-4 w-4 text-teal-400" />
                {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-teal-400" />
                {settings.email}
              </a>
            </div>
            <p className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-950/60 px-3 py-1 text-xs text-teal-200">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
              Reg. No.: {settings.registration_no}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-4">
              {ui.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">{ui.nav.about}</Link></li>
              <li><Link href="/doctors" className="hover:text-white transition-colors">{ui.nav.doctors}</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">{ui.nav.services}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{ui.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-4">
              {ui.footer.transparency}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/rates" className="text-teal-300 hover:text-white font-semibold transition-colors">{ui.nav.rates}</Link></li>
              <li><Link href="/patient-info" className="hover:text-white transition-colors">{ui.nav.rights}</Link></li>
              <li><Link href="/patient-info#privacy" className="hover:text-white transition-colors">{ui.patientInfo.privacyTitle}</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">{ui.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row gap-2 justify-between">
          <p>{ui.footer.emergencyNote}</p>
          <p>{ui.footer.rightsNote}</p>
        </div>
        <div className="mt-4 rounded-xl bg-amber-400/10 border border-amber-300/20 px-3 py-2 text-[11px] text-amber-200 text-center">
          {ui.demoBanner}
        </div>
      </div>
    </footer>
  );
}
