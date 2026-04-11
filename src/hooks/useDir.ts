"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Returns dir only after hydration.
 * Before mount → always "ltr" (matches SSR).
 * After mount  → real direction from locale.
 */
export function useDir(): "ltr" | "rtl" {
  const { dir }         = useLanguage();
  const [safeDir, setSafeDir] = useState<"ltr" | "rtl">("ltr");

  useEffect(() => {
    setSafeDir(dir);
  }, [dir]);

  return safeDir;
}
