"use client";

import React from "react";
import { use }   from "react";
import Link      from "next/link";
import { notFound } from "next/navigation";
import { artists }   from "@/data/artists";
import { tableaux }  from "@/data/tableaux";
import { sculptures } from "@/data/sculptures";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar          from "@/components/Navbar";
import Footer          from "@/components/Footer";
import CartSidebar     from "@/components/CartSidebar";
import ProductCard     from "@/components/ProductCard";
import type { Artwork } from "@/types";

interface Props { params: Promise<{ slug: string }> }

export default function ArtistePage({ params }: Props) {
  const { slug }       = use(params);
  const { locale, t, dir } = useLanguage();
  const ta = t.artists;

  const artist = artists.find((a) => a.slug === slug);
  if (!artist) notFound();

  const works: Artwork[] = [
    ...tableaux.filter((a) => a.artistSlug === slug),
    ...sculptures.filter((a) => a.artistSlug === slug),
  ];

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      {/* Hero */}
      <div className={`relative pt-32 pb-16 bg-gradient-to-br ${artist.bg}`}>
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage:`repeating-linear-gradient(45deg,#D4AF37 0,#D4AF37 1px,transparent 0,transparent 50%)`, backgroundSize:"20px 20px" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <Link href="/artistes" className="font-body text-xs text-cream/30 hover:text-gold-400 transition-colors mb-8 inline-block">
            ← {ta.title}
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
            {/* Avatar placeholder */}
            <div className="w-24 h-24 border border-gold-400/20 flex items-center justify-center flex-shrink-0"
              style={{ background:`linear-gradient(135deg, rgba(212,175,55,0.1), transparent)` }}>
              <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                <circle cx="24" cy="18" r="8" stroke={artist.accentColor} strokeWidth="1" opacity="0.5" />
                <path d="M8 42 Q24 34 40 42" stroke={artist.accentColor} strokeWidth="1" fill="none" opacity="0.4" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-display text-4xl font-light text-cream/95">{artist.name}</h1>
                {artist.verified && (
                  <span className="font-body text-[10px] tracking-widest uppercase text-gold-400 border border-gold-400/30 px-2 py-0.5">
                    {ta.verified}
                  </span>
                )}
              </div>
              <p className="font-body text-sm text-cream/50">{artist.city[locale]} — {ta.since} {artist.joined}</p>
              <p className="font-body text-xs text-gold-400/70 mt-1">{artist.specialty[locale]}</p>
            </div>
            <div className="sm:ml-auto text-right">
              <p className="font-display text-3xl font-light text-gold-gradient">{artist.worksCount}</p>
              <p className="font-body text-[11px] text-cream/30 uppercase tracking-widest">{ta.works}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 space-y-16">

        {/* Bio */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-gold-400/60 mb-4">{ta.biography}</p>
            <p className="font-body text-base text-cream/60 leading-relaxed">{artist.bio[locale]}</p>
          </div>
          <div className="space-y-4">
            {[
              { label: ta.specialty, value: artist.specialty[locale] },
              { label: ta.since,     value: artist.joined             },
              { label: "Ville",      value: artist.city[locale]       },
            ].map((item) => (
              <div key={item.label} className="border border-gold-400/10 bg-obsidian-800 px-4 py-3">
                <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-1">{item.label}</p>
                <p className="font-body text-sm text-cream/70">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Works */}
        {works.length > 0 && (
          <div>
            <div className="h-px bg-gold-400/10 mb-12" />
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-gold-400/60 mb-3">{ta.portfolio}</p>
            <h2 className="font-display text-3xl font-light text-gold-gradient mb-8">
              {locale === "fr" ? "Œuvres de " : locale === "ar" ? "أعمال " : "Works by "}
              {artist.name}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {works.map((a) => <ProductCard key={a.id} artwork={a} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
