"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { translations, type Locale, type Translations } from "@/translations";

interface LanguageContextValue {
  locale:    Locale;
  t:         Translations;
  setLocale: (l: Locale) => void;
  dir:       "ltr" | "rtl";
  mounted:   boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale,  setLocaleState] = useState<Locale>("fr");
  const [mounted, setMounted]     = useState(false);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.documentElement.lang = l;
    document.documentElement.dir  = l === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lawha-locale", l);
  }, []);

  useEffect(() => {
    // Read saved locale only after mount (client-only)
    const saved = localStorage.getItem("lawha-locale") as Locale | null;
    if (saved && ["fr", "ar", "en"].includes(saved)) {
      setLocaleState(saved);
      document.documentElement.lang = saved;
      document.documentElement.dir  = saved === "ar" ? "rtl" : "ltr";
    }
    setMounted(true);
  }, []);

  const value: LanguageContextValue = {
    locale,
    t:       translations[locale] as unknown as Translations,
    setLocale,
    dir:     locale === "ar" ? "rtl" : "ltr",
    mounted,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
