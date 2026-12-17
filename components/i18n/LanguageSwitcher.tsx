"use client";

import { useEffect, useState } from "react";
import { currentLanguage, setLanguage, type Language } from "@/lib/translate";

const OPTIONS: { value: Language; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "fr", label: "FR", name: "Français" },
];

/**
 * EN | FR switch. `notranslate` keeps the labels themselves from being translated.
 * Reads the choice after mounting so the server and browser render the same thing.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const [language, setCurrent] = useState<Language>("en");
  useEffect(() => setCurrent(currentLanguage()), []);

  return (
    <div
      role="group"
      aria-label="Language / Langue"
      translate="no"
      className={`notranslate inline-flex h-9 items-center rounded-full border border-[#DCE5F5] bg-white p-0.5 ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = option.value === language;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            title={option.name}
            aria-label={option.name}
            aria-pressed={active}
            onClick={() => setLanguage(option.value)}
            className={`h-8 min-w-[2.5rem] rounded-full px-2.5 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155DFC] ${
              active ? "bg-[#155DFC] text-white" : "text-[#4A5670] hover:text-[#0B1B3F]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
