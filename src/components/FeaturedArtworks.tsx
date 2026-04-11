"use client";

import React from "react";
import Link  from "next/link";
import { tableaux }   from "@/data/tableaux";
import { sculptures } from "@/data/sculptures";
import { useLanguage } from "@/contexts/LanguageContext";
import ProductCard     from "./ProductCard";
import type { Artwork } from "@/types";

export default function FeaturedArtworks() {
  const { t, dir } = useLanguage();
  const th = t.home;

  const featuredTableaux:   Artwork[] = tableaux.filter((a) => a.featured).slice(0, 3);
  const featuredSculptures: Artwork[] = sculptures.filter((a) => a.featured).slice(0, 3);

  return (
    <section dir={dir} suppressHydrationWarning className="relative py-24 bg-obsidian-900">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-20">

        {/* ── Tableaux en vedette ── */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-3">{th.featuredSub}</p>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide text-gold-gradient">
                {t.nav.tableaux}
              </h2>
            </div>
            <Link href="/tableaux" className="btn-outline-gold text-xs flex-shrink-0">
              {th.viewAllTableaux}
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTableaux.map((a) => <ProductCard key={a.id} artwork={a} />)}
          </div>
        </div>

        <div className="h-px bg-gold-400/10" />

        {/* ── Sculptures en vedette ── */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-3">{th.featuredSub}</p>
              <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide text-gold-gradient">
                {t.nav.sculptures}
              </h2>
            </div>
            <Link href="/sculptures" className="btn-outline-gold text-xs flex-shrink-0">
              {th.viewAllSculptures}
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredSculptures.map((a) => <ProductCard key={a.id} artwork={a} />)}
          </div>
        </div>

      </div>
    </section>
  );
}
