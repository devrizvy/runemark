"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "bn", label: "বাংলা" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

/** Sharp segmented EN | বাংলা toggle. Active option sits on the elevated surface. */
export default function LanguageToggle({ className }: { className?: string }) {
  const [lang, setLang] = useState<LanguageCode>("en");

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "flex items-center border border-[#24242C]",
        className,
      )}
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = lang === code;

        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            className={cn(
              "font-mono text-[11px] font-medium uppercase tracking-[0.15em]",
              "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
              "px-2.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
              isActive
                ? "bg-[#141419] text-[#F8FAFC]"
                : "text-[#94A3B8] hover:text-[#F8FAFC]",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
