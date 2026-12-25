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
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#052049] border border-white/20 text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wide hover:bg-[#058488] transition-colors shadow-md"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">{ui.cta.whatsappEnquiry}</span>
    </a>
  );
}
