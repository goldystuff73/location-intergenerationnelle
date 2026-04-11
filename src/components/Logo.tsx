"use client";

import React from "react";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { icon: 28, textMain: "text-lg", textSub: "text-[9px]" },
  md: { icon: 36, textMain: "text-2xl", textSub: "text-[10px]" },
  lg: { icon: 48, textMain: "text-3xl", textSub: "text-xs" },
};

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const s = sizes[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="Lawha Maroc — Accueil"
    >
      {/* ── Geometric zellige-inspired icon ── */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-500 group-hover:rotate-[30deg]"
        aria-hidden="true"
      >
        {/* Outer octagon */}
        <polygon
          points="18,2 30,2 46,18 46,30 30,46 18,46 2,30 2,18"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
        />
        {/* Inner star / zellige motif */}
        <polygon
          points="24,8 28,18 38,18 30,25 33,35 24,29 15,35 18,25 10,18 20,18"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="1"
          opacity="0.7"
        />
        {/* Centre diamond */}
        <polygon
          points="24,19 28,24 24,29 20,24"
          fill="url(#goldGrad)"
          opacity="0.9"
        />
        {/* Corner accents */}
        <circle cx="24" cy="4"  r="1.2" fill="url(#goldGrad)" />
        <circle cx="44" cy="24" r="1.2" fill="url(#goldGrad)" />
        <circle cx="24" cy="44" r="1.2" fill="url(#goldGrad)" />
        <circle cx="4"  cy="24" r="1.2" fill="url(#goldGrad)" />

        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#EFC84A" />
            <stop offset="50%"  stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A8801B" />
          </linearGradient>
        </defs>
      </svg>

      {/* ── Wordmark ── */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-light tracking-[0.18em] text-gold-gradient uppercase ${s.textMain}`}
          style={{ letterSpacing: "0.18em" }}
        >
          Lawha
        </span>
        <span
          className={`font-body font-medium tracking-[0.35em] text-gold-400/70 uppercase ${s.textSub} mt-[3px]`}
          style={{ letterSpacing: "0.35em" }}
        >
          Maroc
        </span>
      </div>
    </Link>
  );
}
