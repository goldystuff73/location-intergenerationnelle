"use client";

import React from "react";
import Link  from "next/link";
import { artists }     from "@/data/artists";
import { useLanguage } from "@/contexts/LanguageContext";

function AvatarSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
      <circle cx="40" cy="40" r="38" stroke={color} strokeWidth="0.7" opacity="0.2" />
      <circle cx="40" cy="30" r="12" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <path d="M16 66 Q40 54 64 66" stroke={color} strokeWidth="0.8" fill="none" opacity="0.35" />
      {[0,72,144,216,288].map((deg, i) => {
        const r = deg * Math.PI / 180;
        return <circle key={i} cx={40 + 36 * Math.cos(r)} cy={40 + 36 * Math.sin(r)} r="1.8" fill={color} opacity="0.3" />;
      })}
    </svg>
  );
}

export default function FeaturedArtists() {
  const { locale, t, dir } = useLanguage();
  const th = t.home;
  const ta = t.artists;

  const featured = artists.filter((a) => a.verified).slice(0, 4);

  return (
    <section dir={dir} suppressHydrationWarning className="relative py-24 bg-obsidian-900">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{th.artistsSub}</p>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide text-gold-gradient">{th.artistsTitle}</h2>
          </div>
          <Link href="/artistes" className="btn-outline-gold flex-shrink-0">{th.viewAllArtists}</Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((artist) => (
            <Link key={artist.slug} href={`/artistes/${artist.slug}`}
              className="group flex flex-col border border-gold-400/10 bg-obsidian-800
                         hover:border-gold-400/35 transition-all duration-300
                         hover:shadow-[0_8px_32px_rgba(212,175,55,0.1)]">
              <div className={`relative h-48 bg-gradient-to-br ${artist.bg} flex items-center justify-center overflow-hidden`}>
                <div className="w-20 h-20">
                  <AvatarSvg color={artist.accentColor} />
                </div>
                <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-base font-medium text-cream/90 group-hover:text-gold-400 transition-colors">
                    {artist.name}
                  </h3>
                  {artist.verified && (
                    <svg className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 1l1.8 2.6 3-.6-1 2.9 2.2 2.1-2.8 1.2.2 3.1-2.8-1.2L8 13.5l-1.6-2.4-2.8 1.2.2-3.1L1 7.9l2.2-2.1-1-2.9 3 .6z" />
                    </svg>
                  )}
                </div>
                <p className="font-body text-[11px] text-cream/35">{artist.city[locale]}</p>
                <p className="font-body text-xs text-gold-400/60">{artist.specialty[locale]}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-body text-[10px] text-cream/25">{artist.worksCount} {ta.works}</span>
                  <span className="font-body text-[10px] text-gold-400/50 group-hover:text-gold-400 transition-colors uppercase tracking-wider">
                    {ta.viewWorks} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
