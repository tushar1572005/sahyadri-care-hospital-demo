"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      <section className="bg-[#052049] text-white py-14 border-b border-[#D4D8DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7DD3FC] mb-2">
            Location &amp; Front Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal">{ui.contact.title}</h1>
          <p className="text-sm text-white/80 mt-2">{ui.contact.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-8">
            <dl className="divide-y divide-[#D4D8DD] border-t border-b border-[#D4D8DD] text-sm">
              <div className="py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#058488] mb-1">
                  {ui.contact.addressTitle}
                </dt>
                <dd className="text-[#1A1F2B] leading-relaxed">{address}</dd>
              </div>
              <div className="py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#058488] mb-1">
                  {ui.contact.phonesTitle}
                </dt>
                <dd className="space-y-1 text-[#1A1F2B]">
                  <p>
                    Reception:{" "}
                    <a href={`tel:${settings.phone}`} className="font-semibold underline underline-offset-2 hover:text-[#006BE9]">
                      {settings.phone}
                    </a>
                  </p>
                  <p className="text-[#B91C1C] font-semibold">
                    24×7 Emergency:{" "}
                    <a href={`tel:${settings.emergency_phone}`} className="underline underline-offset-2">
                      {settings.emergency_phone}
                    </a>
                  </p>
                  <p className="text-[#4A5568]">{settings.email}</p>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#058488] mb-1">
                  {ui.contact.hoursTitle}
                </dt>
                <dd className="text-[#1A1F2B]">{opdHours}</dd>
                <dd className="text-xs text-[#64748B] mt-1">
                  Visiting Hours: {settings.visiting_hours_en}
                </dd>
              </div>
            </dl>

            <a
              href={buildWhatsAppLink(settings.whatsapp_number, settings.name_en)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#052049] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#006BE9] transition-colors"
            >
              {ui.cta.whatsappEnquiry}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <div className="border border-[#D4D8DD]">
              <iframe
                title="Hospital Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.city + " Maharashtra Hospital")}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F4F5F7] border-t-2 border-[#052049] p-7 sm:p-9 h-fit">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#052049] mb-2">
              {ui.contact.formTitle}
            </h2>
            <p className="text-xs text-[#526071] border-l-2 border-[#B45309] pl-3 py-1 mb-6">
              {ui.contact.formNote}
            </p>

            {submitted && (
              <div className="mb-5 border border-[#058488] bg-white p-3.5 text-sm text-[#052049] flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#058488] shrink-0 mt-0.5" />
                {ui.contact.sentMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#374151] mb-1.5">
                  {ui.contact.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#B8BFC8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#052049]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#374151] mb-1.5">
                  {ui.contact.phoneLabel} *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="w-full border border-[#B8BFC8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#052049]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#374151] mb-1.5">
                  {ui.contact.messageLabel}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#B8BFC8] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#052049]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#052049] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#006BE9] transition-colors cursor-pointer"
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
