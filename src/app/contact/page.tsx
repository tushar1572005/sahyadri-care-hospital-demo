"use client";

import { useState } from "react";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { useHospital } from "@/components/HospitalProvider";
import { getUI } from "@/lib/i18n";
import { buildWhatsAppLink, pickLang } from "@/lib/utils";

export default function ContactPage() {
  const { lang, settings } = useHospital();
  const ui = getUI(lang);
  const address = pickLang(settings as unknown as Record<string, unknown>, "address", lang);
  const opdHours = pickLang(settings as unknown as Record<string, unknown>, "opd_hours", lang);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <PublicShell>
      <section className="bg-[#062C2B] text-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-300 mb-2">
            We Are Here To Help
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{ui.contact.title}</h1>
          <p className="text-sm text-teal-100/90 mt-2">{ui.contact.subtitle}</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10">

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{ui.contact.addressTitle}</h2>
                  <p className="text-sm text-slate-600 mt-0.5">{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{ui.contact.phonesTitle}</h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Reception: <a href={`tel:${settings.phone}`} className="font-semibold text-teal-700 hover:underline">{settings.phone}</a>
                  </p>
                  <p className="text-sm text-rose-700 font-semibold">
                    Emergency (24×7): <a href={`tel:${settings.emergency_phone}`} className="hover:underline">{settings.emergency_phone}</a>
                  </p>
                  <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    {settings.email}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{ui.contact.hoursTitle}</h2>
                  <p className="text-sm text-slate-600 mt-0.5">{opdHours}</p>
                  <p className="text-xs text-slate-500 mt-1">Visiting Hours: {settings.visiting_hours_en}</p>
                </div>
              </div>

              <a
                href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {ui.cta.whatsappEnquiry}
              </a>
              <p className="text-[11px] text-center text-slate-500">{ui.cta.bookNote}</p>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="Hospital Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.city + " Maharashtra Hospital")}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-60 border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Minimal General Enquiry Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm h-fit">
            <h2 className="text-xl font-bold text-slate-900 mb-2">{ui.contact.formTitle}</h2>
            <div className="mb-5 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              {ui.contact.formNote}
            </div>

            {submitted && (
              <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-900 flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                {ui.contact.sentMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ui.contact.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ui.contact.phoneLabel} *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ui.contact.messageLabel}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 transition-colors cursor-pointer"
              >
                {ui.contact.submitBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
