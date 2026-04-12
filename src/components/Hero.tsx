"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

/* ── Animated counter ─────────────────────────────────────────────── */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps    = 60;
          const inc      = target / steps;
          let   current  = 0;
          const timer = setInterval(() => {
            current += inc;
            if (current >= target) { setCount(target); clearInterval(timer); }
            else                    setCount(Math.floor(current));
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Moroccan SVG background pattern ──────────────────────────────── */
function ZelligeBg() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="zellige" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          {/* 8-pointed star / zellige motif */}
          <polygon
            points="40,8 46,22 60,22 50,31 54,46 40,38 26,46 30,31 20,22 34,22"
            fill="none" stroke="#D4AF37" strokeWidth="0.6"
          />
          <polygon
            points="40,18 44,28 54,28 47,34 50,44 40,38 30,44 33,34 26,28 36,28"
            fill="none" stroke="#D4AF37" strokeWidth="0.4" opacity="0.5"
          />
          <rect x="36" y="36" width="8" height="8"
            fill="none" stroke="#D4AF37" strokeWidth="0.4"
            transform="rotate(45 40 40)" opacity="0.6"
          />
          {/* Corner dots */}
          <circle cx="0"  cy="0"  r="1" fill="#D4AF37" />
          <circle cx="80" cy="0"  r="1" fill="#D4AF37" />
          <circle cx="0"  cy="80" r="1" fill="#D4AF37" />
          <circle cx="80" cy="80" r="1" fill="#D4AF37" />
          <circle cx="40" cy="0"  r="0.6" fill="#D4AF37" />
          <circle cx="0"  cy="40" r="0.6" fill="#D4AF37" />
          <circle cx="80" cy="40" r="0.6" fill="#D4AF37" />
          <circle cx="40" cy="80" r="0.6" fill="#D4AF37" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zellige)" />
    </svg>
  );
}

/* ── Floating art cards ────────────────────────────────────────────── */
const artCards = [
  {
    id: 1,
    title:  "Arabesque",
    medium: "Huile sur toile",
    price:  "3 200 MAD",
    x: "right-[4%]", y: "top-[18%]",
    rotate: "rotate-[4deg]",
    delay:  "delay-300",
    color:  "from-amber-100 to-orange-200",
    accent: "#EFC84A",
  },
  {
    id: 2,
    title:  "Zellige Bleu",
    medium: "Aquarelle",
    price:  "1 800 MAD",
    x: "right-[10%]", y: "bottom-[20%]",
    rotate: "-rotate-[3deg]",
    delay:  "delay-500",
    color:  "from-sky-100 to-cyan-200",
    accent: "#6BB5D4",
  },
  {
    id: 3,
    title:  "Calligraphie",
    medium: "Encre sur papier",
    price:  "950 MAD",
    x: "right-[28%]", y: "top-[10%]",
    rotate: "rotate-[1deg]",
    delay:  "delay-400",
    color:  "from-rose-100 to-pink-200",
    accent: "#D45A37",
  },
];

/* ── Main component ────────────────────────────────────────────────── */
export default function Hero() {
  const { t, dir } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { value: 1200, suffix: "+", label: t.hero.stats.artworks },
    { value: 340,  suffix: "+", label: t.hero.stats.artists  },
    { value: 12,   suffix: "",  label: t.hero.stats.cities   },
    { value: 8500, suffix: "+", label: t.hero.stats.sales    },
  ];

  return (
    <section
      dir={dir} suppressHydrationWarning
      className="relative min-h-screen flex flex-col overflow-hidden bg-obsidian-900"
      aria-label="Hero section"
    >
      {/* ── Layered backgrounds ── */}
      <ZelligeBg />

      {/* Radial gold glow — top left */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full
                      bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)]
                      pointer-events-none" />

      {/* Radial gold glow — bottom right */}
      <div className="absolute -bottom-40 -right-20 w-[700px] h-[700px] rounded-full
                      bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_65%)]
                      pointer-events-none" />

      {/* Top border line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

      {/* ── Content grid ── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 lg:px-10
                      flex items-center pt-28 pb-16 lg:pt-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center w-full">

          {/* ══════ LEFT — Text ══════ */}
          <div className={`flex flex-col ${dir === "rtl" ? "items-end text-right" : "items-start text-left"}`}>

            {/* Badge */}
            <div
              className={`
                inline-flex items-center gap-2 px-4 py-1.5 mb-8
                border border-gold-400/30 bg-gold-400/5
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: "0ms" }}
            >
              {/* Star ornament */}
              <svg className="w-3 h-3 text-gold-400 flex-shrink-0" viewBox="0 0 12 12" fill="currentColor">
                <polygon points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,10.5 6,8.5 2.5,10.5 3.5,7 1,4.5 4.5,4.5" />
              </svg>
              <span className="font-body text-[11px] tracking-[0.25em] uppercase text-gold-400/80">
                {t.badge}
              </span>
              <svg className="w-3 h-3 text-gold-400 flex-shrink-0" viewBox="0 0 12 12" fill="currentColor">
                <polygon points="6,1 7.5,4.5 11,4.5 8.5,7 9.5,10.5 6,8.5 2.5,10.5 3.5,7 1,4.5 4.5,4.5" />
              </svg>
            </div>

            {/* Tagline */}
            <p
              className={`
                font-body text-xs tracking-[0.4em] uppercase text-gold-400/60 mb-5
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: "100ms" }}
            >
              {t.hero.tagline}
            </p>

            {/* Main headline */}
            <h1 className="font-display font-light leading-[1.1] tracking-wide mb-8">
              {[t.hero.headline1, t.hero.headline2, t.hero.headline3].map((line, i) => (
                <span
                  key={i}
                  className={`
                    block transition-all duration-700
                    ${i === 1 ? "text-gold-gradient text-5xl sm:text-6xl lg:text-7xl xl:text-8xl" : "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-cream/90"}
                    ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
                  `}
                  style={{ transitionDelay: `${150 + i * 100}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Ornament divider */}
            <div
              className={`
                flex items-center gap-3 w-full max-w-xs mb-8
                transition-all duration-700
                ${visible ? "opacity-100" : "opacity-0"}
              `}
              style={{ transitionDelay: "450ms" }}
            >
              <div className="flex-1 h-px bg-gradient-to-r from-gold-400/40 to-transparent" />
              <svg className="w-4 h-4 text-gold-400/60 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                <polygon points="8,2 9.5,6.5 14,6.5 10.5,9.5 12,14 8,11.5 4,14 5.5,9.5 2,6.5 6.5,6.5" />
              </svg>
              <div className="flex-1 h-px bg-gradient-to-l from-gold-400/40 to-transparent" />
            </div>

            {/* Sub-heading */}
            <p
              className={`
                font-body text-base leading-relaxed text-cream/55 max-w-lg mb-10
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: "500ms" }}
            >
              {t.hero.subheading}
            </p>

            {/* CTA buttons */}
            <div
              className={`
                flex flex-wrap gap-4 mb-16
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: "600ms" }}
            >
              <Link href="/tableaux" className="btn-gold">
                {t.hero.cta_primary}
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
              <Link href="/sculptures" className="btn-outline-gold">
                {t.hero.cta_secondary}
              </Link>
            </div>

            {/* Stats row */}
            <div
              className={`
                grid grid-cols-2 sm:grid-cols-4 gap-6 w-full
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: "700ms" }}
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="font-display text-2xl lg:text-3xl font-light text-gold-gradient">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-body text-[11px] tracking-widest uppercase text-cream/40">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ══════ RIGHT — Floating art cards ══════ */}
          <div className="relative hidden lg:flex items-center justify-center h-[560px]">

            {/* Central glow circle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 rounded-full
                              bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)]
                              animate-[borderGlow_4s_ease-in-out_infinite]" />
            </div>

            {/* Central Moroccan mandala */}
            <div className="relative z-10 w-64 h-64">
              <MandalaArt />
            </div>

            {/* Floating cards */}
            {artCards.map((card) => (
              <ArtCard key={card.id} card={card} visible={visible} />
            ))}

            {/* Scroll hint */}
            <div
              className={`
                absolute bottom-0 left-1/2 -translate-x-1/2
                flex flex-col items-center gap-2
                transition-all duration-700
                ${visible ? "opacity-100" : "opacity-0"}
              `}
              style={{ transitionDelay: "900ms" }}
            >
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/30">
                {t.hero.scroll}
              </span>
              <div className="w-px h-10 bg-gradient-to-b from-gold-400/40 to-transparent animate-[fadeIn_2s_ease-in-out_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 inset-x-0 h-32
                      bg-gradient-to-t from-obsidian-900 to-transparent pointer-events-none" />
    </section>
  );
}

/* ── Art card component ────────────────────────────────────────────── */
interface ArtCardProps {
  card: typeof artCards[0];
  visible: boolean;
}

function ArtCard({ card, visible }: ArtCardProps) {
  return (
    <div
      className={`
        absolute ${card.x} ${card.y} ${card.rotate}
        w-40 rounded-sm overflow-hidden
        border border-gold-400/20 shadow-[0_8px_28px_rgba(212,175,55,0.15)]
        cursor-pointer group
        transition-all duration-1000
        hover:scale-105 hover:shadow-[0_12px_48px_rgba(212,175,55,0.2)]
        hover:border-gold-400/50 hover:rotate-0 hover:z-20
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{ transitionDelay: card.delay.replace("delay-", "") + "ms" }}
    >
      {/* Art canvas placeholder */}
      <div className={`h-36 bg-gradient-to-br ${card.color} relative overflow-hidden`}>
        <AbstractArt accentColor={card.accent} />
      </div>

      {/* Info bar */}
      <div className="px-3 py-2.5 bg-obsidian-800">
        <p className="font-display text-xs font-medium text-cream/80 truncate">{card.title}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="font-body text-[9px] text-cream/35 uppercase tracking-wider">{card.medium}</span>
          <span className="font-body text-[10px] text-gold-400 font-medium">{card.price}</span>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gold-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
}

/* ── Abstract art SVG (per card) ───────────────────────────────────── */
function AbstractArt({ accentColor }: { accentColor: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 144" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background geometric forms */}
      <polygon points="80,10 140,50 140,94 80,134 20,94 20,50" fill="none" stroke={accentColor} strokeWidth="0.6" opacity="0.4" />
      <polygon points="80,25 125,50 125,94 80,119 35,94 35,50" fill="none" stroke={accentColor} strokeWidth="0.4" opacity="0.3" />
      {/* Inner star */}
      <polygon
        points="80,35 87,57 110,57 92,70 99,92 80,80 61,92 68,70 50,57 73,57"
        fill="none" stroke={accentColor} strokeWidth="0.8" opacity="0.6"
      />
      {/* Centre */}
      <circle cx="80" cy="72" r="6" fill={accentColor} opacity="0.35" />
      <circle cx="80" cy="72" r="2.5" fill={accentColor} opacity="0.7" />
    </svg>
  );
}

/* ── Central Mandala ───────────────────────────────────────────────── */
function MandalaArt() {
  return (
    <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Outer ring */}
      <circle cx="128" cy="128" r="120" stroke="url(#mg1)" strokeWidth="0.8" opacity="0.4" />
      <circle cx="128" cy="128" r="108" stroke="url(#mg1)" strokeWidth="0.5" opacity="0.25" />

      {/* Outer 12-point star */}
      <polygon
        points="128,12 134,48 158,28 148,62 180,52 162,82 196,84 172,108 204,120 176,136 200,156 170,162 184,194 154,190 156,224 128,208 100,224 102,190 72,194 86,162 56,156 80,136 52,120 84,108 60,84 94,82 76,52 108,62 98,28 122,48"
        stroke="url(#mg1)" strokeWidth="0.7" fill="none" opacity="0.45"
      />

      {/* Middle 8-point star */}
      <polygon
        points="128,52 138,88 170,78 154,108 186,118 158,138 170,170 138,160 128,196 118,160 86,170 98,138 70,118 102,108 86,78 118,88"
        stroke="url(#mg1)" strokeWidth="0.9" fill="none" opacity="0.55"
      />

      {/* Inner geometric */}
      <polygon
        points="128,84 138,108 164,108 144,124 152,148 128,134 104,148 112,124 92,108 118,108"
        stroke="url(#mg1)" strokeWidth="1.2" fill="none" opacity="0.7"
      />
      <polygon
        points="128,84 138,108 164,108 144,124 152,148 128,134 104,148 112,124 92,108 118,108"
        stroke="url(#mg1)" strokeWidth="0.5" fill="rgba(212,175,55,0.05)"
        transform="rotate(36 128 128)" opacity="0.4"
      />

      {/* Centre diamond */}
      <polygon points="128,112 138,128 128,144 118,128" fill="url(#mg2)" opacity="0.8" />
      <circle cx="128" cy="128" r="4" fill="url(#mg2)" />

      {/* Dot accents around middle ring */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle  = (i / 8) * 2 * Math.PI - Math.PI / 2;
        const r      = 92;
        const cx     = 128 + r * Math.cos(angle);
        const cy     = 128 + r * Math.sin(angle);
        return <circle key={i} cx={cx} cy={cy} r="2.5" fill="url(#mg2)" opacity="0.6" />;
      })}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
        const r     = 116;
        const cx    = 128 + r * Math.cos(angle);
        const cy    = 128 + r * Math.sin(angle);
        return <circle key={i} cx={cx} cy={cy} r="1.5" fill="url(#mg1)" opacity="0.4" />;
      })}

      <defs>
        <linearGradient id="mg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#EFC84A" />
          <stop offset="50%"  stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A8801B" />
        </linearGradient>
        <radialGradient id="mg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#EFC84A" />
          <stop offset="100%" stopColor="#D4AF37" />
        </radialGradient>
      </defs>
    </svg>
  );
}
