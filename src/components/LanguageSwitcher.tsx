"use client";

import { useHospital } from "./HospitalProvider";
import { Lang } from "@/lib/types";

const OPTIONS: { code: Lang; label: string }[] = [
  { code: "mr", label: "मराठी" },
  { code: "hi", label: "हिन्दी" },
  { code: "en", label: "English" },
];

export function LanguageSwitcher({
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  const { lang, setLang } = useHospital();

  return (
    <div
      className={`inline-flex items-center border ${
        inverted ? "border-white/25" : "border-[#C7CCD3]"
      }`}
      role="group"
      aria-label="Language switcher"
    >
      {OPTIONS.map((opt, idx) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            className={`px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
              idx > 0
                ? inverted
                  ? "border-l border-white/20"
                  : "border-l border-[#C7CCD3]"
                : ""
            } ${
              active
                ? inverted
                  ? "bg-white text-[#052049]"
                  : "bg-[#052049] text-white"
                : inverted
                  ? "text-white/85 hover:bg-white/10"
                  : "text-[#374151] hover:bg-[#F4F5F7]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
