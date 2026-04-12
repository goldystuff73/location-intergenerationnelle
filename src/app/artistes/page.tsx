"use client";

import React from "react";
import Link  from "next/link";
import { artists }      from "@/data/artists";
import { useLanguage }  from "@/contexts/LanguageContext";
import Navbar           from "@/components/Navbar";
import Footer           from "@/components/Footer";
import CartSidebar      from "@/components/CartSidebar";

function AvatarSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
      <circle cx="50" cy="50" r="48" stroke={color} strokeWidth="0.8" opacity="0.25" />
      <circle cx="50" cy="38" r="14" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.8" opacity="0.5" />
      <path d="M20 82 Q50 66 80 82" stroke={color} strokeWidth="0.8" fill="none" opacity="0.4" />
      {[0,60,120,180,240,300].map((deg, i) => {
        const r = deg * Math.PI / 180;
        return <circle key={i} cx={50 + 46 * Math.cos(r)} cy={50 + 46 * Math.sin(r)} r="1.8" fill={color} opacity="0.3" />;
      })}
    </svg>
  );
}

export default function ArtistesPage() {
  const { locale, t, dir } = useLanguage();
  const ta = t.artists;

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      {/* Header */}
      <div className="relative pt-32 pb-16 border-b border-gold-400/10">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage:`repeating-linear-gradient(45deg,#D4AF37 0,#D4AF37 1px,transparent 0,transparent 50%)`, backgroundSize:"20px 20px" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-3">Lawha Maroc</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-gold-gradient mb-4">{ta.title}</h1>
          <p className="font-body text-sm text-cream/40">{artists.length} {ta.sub}</p>
        </div>
      </div>

      {/* Artists grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <Link key={artist.slug} href={`/artistes/${artist.slug}`}
              className="group flex flex-col border border-gold-400/10 bg-obsidian-800
                         hover:border-gold-400/35 transition-all duration-300
                         hover:shadow-[0_8px_32px_rgba(212,175,55,0.1)]">
              {/* Avatar */}
              <div className={`relative h-52 bg-gradient-to-br ${artist.bg} flex items-center justify-center overflow-hidden`}>
                <div className="w-28 h-28">
                  <AvatarSvg color={artist.accentColor} />
                </div>
                <div className="absolute inset-0 bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-medium text-cream/90 group-hover:text-gold-400 transition-colors">
                        {artist.name}
                      </h2>
                      {artist.verified && (
                        <svg className="w-4 h-4 text-gold-400 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M8 1l1.8 2.6 3-.6-1 2.9 2.2 2.1-2.8 1.2.2 3.1-2.8-1.2L8 13.5l-1.6-2.4-2.8 1.2.2-3.1L1 7.9l2.2-2.1-1-2.9 3 .6z" opacity="0.9" />
                        </svg>
                      )}
                    </div>
                    <p className="font-body text-xs text-cream/40 mt-0.5">{artist.city[locale]}</p>
                  </div>
                  <span className="font-body text-[10px] text-cream/30 bg-obsidian-700 px-2 py-1 flex-shrink-0">
                    {artist.worksCount} {ta.works}
                  </span>
                </div>

                <p className="font-body text-xs text-gold-400/70">{artist.specialty[locale]}</p>
                <p className="font-body text-xs text-cream/40 leading-relaxed line-clamp-2">{artist.bio[locale]}</p>

                <div className="flex items-center gap-2 text-gold-400/60 group-hover:text-gold-400 transition-colors mt-1">
                  <span className="font-body text-[11px] tracking-widest uppercase">{ta.viewWorks}</span>
                  <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" d="M2 6h8M7 3l3 3-3 3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
