"use client";

/**
 * Wraps any component that uses dir/locale so it only renders
 * after hydration — avoids server/client mismatch.
 */
import React, { useEffect, useState, type ReactNode } from "react";

export default function ClientShell({ children, fallback }: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <>{fallback ?? null}</>;
  return <>{children}</>;
}
