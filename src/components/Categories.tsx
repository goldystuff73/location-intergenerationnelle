"use client";

import React from "react";
import Link  from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { tableaux }    from "@/data/tableaux";
import { sculptures }  from "@/data/sculptures";

export default function Categories() {
  const { locale, t, dir } = useLanguage();
  const th = t.home;

  const tableauxCount   = tableaux.length;
  const sculptureCount  = sculptures.length;
  const availTableaux   = tableaux.filter((a) => !a.sold).length;
  const availSculptures = sculptures.filter((a) => !a.sold).length;

  const cats = [
    {
      href:    "/tableaux",
      label:   t.nav.tableaux,
      count:   tableauxCount,
      avail:   availTableaux,
      color:   "#D4AF37",
      bg:      "from-yellow-950 to-obsidian-900",
      desc:    {
        fr: "Peintures, aquarelles, calligraphies, acryliques",
        ar: "لوحات، ألوان مائية، خط عربي، أكريليك",
        en: "Paintings, watercolours, calligraphy, acrylics",
      },
      svgEl: (color: string) => (
        <>
          <rect x="8" y="8" width="32" height="32" rx="1" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
          <polygon points="24,13 29,22 38,22 31,28 34,37 24,31 14,37 17,28 10,22 19,22"
            fill="none" stroke={color} strokeWidth="0.8" opacity="0.7" />
          <circle cx="24" cy="24" r="4" fill={color} opacity="0.35" />
        </>
      ),
    },
    {
      href:    "/sculptures",
      label:   t.nav.sculptures,
      count:   sculptureCount,
      avail:   availSculptures,
      color:   "#C9A026",
      bg:      "from-amber-950 to-obsidian-900",
      desc:    {
        fr: "Bronzes, céramiques, bois sculptés, plâtres",
        ar: "برونز، خزف، خشب منحوت، جص",
        en: "Bronzes, ceramics, carved wood, plaster",
      },
      svgEl: (color: string) => (
        <>
          <ellipse cx="24" cy="24" rx="12" ry="18" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
          <ellipse cx="24" cy="16" rx="8"  ry="8"  fill="none" stroke={color} strokeWidth="0.8" opacity="0.4" />
          <rect x="16" y="38" width="16" height="4" rx="1" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="0.6" opacity="0.5" />
          <circle cx="24" cy="16" r="3" fill={color} opacity="0.3" />
        </>
      ),
    },
  ];

  return (
    <section
      dir={dir} suppressHydrationWarning
      className="relative py-24 bg-obsidian-800"
      style={{
        backgroundImage: `repeating-linear-gradient(
          45deg, transparent, transparent 40px,
          rgba(212,175,55,0.015) 40px, rgba(212,175,55,0.015) 41px
        )`,
      }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col items-center text-center mb-16">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{th.catSub}</p>
          <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide text-gold-gradient">{th.catTitle}</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {cats.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`group relative overflow-hidden flex flex-col gap-6 p-8
                          border border-gold-400/15 bg-gradient-to-br ${cat.bg}
                          hover:border-gold-400/45 transition-all duration-300
                          hover:shadow-[0_8px_40px_rgba(212,175,55,0.15)]`}
            >
              {/* SVG icon */}
              <svg viewBox="0 0 48 48" fill="none" className="w-14 h-14">
                {cat.svgEl(cat.color)}
              </svg>

              <div>
                <h3 className="font-display text-2xl font-light text-cream/90 group-hover:text-gold-400 transition-colors mb-2">
                  {cat.label}
                </h3>
                <p className="font-body text-xs text-cream/40 leading-relaxed mb-4">{cat.desc[locale]}</p>
                <div className="flex items-center gap-4">
                  <span className="font-body text-sm font-medium text-gold-400">{cat.count}</span>
                  <span className="font-body text-xs text-cream/30">
                    {locale === "fr" ? "œuvres au total" : locale === "ar" ? "عمل فني" : "total works"}
                  </span>
                  <span className="text-cream/15">·</span>
                  <span className="font-body text-xs text-gold-400/60">
                    {cat.avail} {locale === "fr" ? "disponibles" : locale === "ar" ? "متاح" : "available"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gold-400/60 group-hover:text-gold-400 transition-colors">
                <span className="font-body text-xs tracking-widest uppercase">
                  {locale === "fr" ? "Découvrir" : locale === "ar" ? "اكتشف" : "Discover"}
                </span>
                <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" d="M2 6h8M7 3l3 3-3 3" />
                </svg>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at top right, ${cat.color}, transparent)` }} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
