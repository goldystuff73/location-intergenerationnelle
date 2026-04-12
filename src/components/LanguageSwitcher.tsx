"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Locale } from "@/translations";

const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: "fr", label: "Français",  native: "FR" },
  { code: "ar", label: "العربية",   native: "AR" },
  { code: "en", label: "English",   native: "EN" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const current = LOCALES.find((l) => l.code === locale)!;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`
          flex items-center gap-1.5 px-3 py-1.5
          border transition-all duration-200 text-xs tracking-widest uppercase
          ${open
            ? "border-gold-400/60 text-gold-300 bg-gold-400/5"
            : "border-gold-400/25 text-gold-400/70 hover:border-gold-400/50 hover:text-gold-400"}
        `}
      >
        <span className="font-body font-medium">{current.native}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 4.5l3.5 3 3.5-3" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute top-full mt-1 right-0 w-36 py-1
                     bg-obsidian-800 border border-gold-400/20
                     shadow-[0_10px_30px_rgba(212,175,55,0.16)] z-50"
        >
          {LOCALES.map((l) => (
            <button
              key={l.code}
              role="option"
              aria-selected={locale === l.code}
              onClick={() => { setLocale(l.code); setOpen(false); }}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 text-xs
                transition-colors duration-150
                ${locale === l.code
                  ? "text-gold-300 bg-gold-400/8"
                  : "text-cream/70 hover:text-gold-400 hover:bg-gold-400/5"}
              `}
            >
              <span className="font-body tracking-widest uppercase w-6">{l.native}</span>
              <span className={`font-medium ${l.code === "ar" ? "font-arabic" : ""}`}>
                {l.label}
              </span>
              {locale === l.code && (
                <svg className="ml-auto w-3 h-3 text-gold-400" fill="currentColor" viewBox="0 0 12 12">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
