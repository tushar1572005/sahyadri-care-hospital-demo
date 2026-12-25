"use client";

import { MessageCircle } from "lucide-react";
import { useHospital } from "./HospitalProvider";
import { buildWhatsAppLink } from "@/lib/utils";
import { getUI } from "@/lib/i18n";

export function FloatingWhatsApp() {
  const { settings, lang } = useHospital();
  const ui = getUI(lang);
  const href = buildWhatsAppLink(settings.whatsapp_number, settings.name_en);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.cta.whatsappEnquiry}
      className="no-print fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#0B5D56] text-white pl-3.5 pr-4 py-3 shadow-xl shadow-teal-950/25 border border-teal-400/30 hover:bg-emerald-600 hover:scale-105 transition-all duration-300"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400 text-slate-950">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />
        <MessageCircle className="relative h-4 w-4" />
      </span>
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        {ui.cta.whatsappEnquiry}
      </span>
    </a>
  );
}
