"use client";

import React from "react";
import Link  from "next/link";
import type { Artwork } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart }     from "@/contexts/CartContext";
import ArtworkSvg      from "./ArtworkSvg";

interface Props {
  artwork: Artwork;
}

export default function ProductCard({ artwork }: Props) {
  const { locale, t } = useLanguage();
  const { add, has }  = useCart();
  const tp = t.product;
  const inCart = has(artwork.id);

  const href   = artwork.type === "tableau"
    ? `/tableaux/${artwork.id}`
    : `/sculptures/${artwork.id}`;

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-MA", {
      style: "currency", currency: "MAD", maximumFractionDigits: 0,
    }).format(n);

  const details =
    artwork.type === "tableau"
      ? `${artwork.widthCm} × ${artwork.heightCm} cm — ${artwork.framed ? tp.framed : tp.unframed}`
      : `H ${artwork.heightCm} cm — ${artwork.material[locale]}`;

  const subInfo =
    artwork.type === "tableau"
      ? artwork.medium[locale]
      : artwork.edition[locale];

  return (
    <article className="group relative flex flex-col border border-gold-400/15 bg-obsidian-800
                         hover:border-gold-400/40 transition-all duration-300
                         hover:shadow-[0_8px_40px_rgba(212,175,55,0.12)]">
      {/* ── Art canvas ── */}
      <Link href={href} className="relative block h-56 overflow-hidden bg-obsidian-900">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-sky-100" />
        <div className="absolute inset-0 opacity-40 zellige-bg" />
        <ArtworkSvg accent={artwork.accentColor} type={artwork.type} />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-white/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="font-body text-xs tracking-[0.25em] uppercase text-gold-700 border border-gold-500/40 px-4 py-2 bg-white/70">
            {locale === "fr" ? "Voir l'œuvre" : locale === "ar" ? "مشاهدة العمل" : "View artwork"}
          </span>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {artwork.new && (
            <span className="bg-gold-400 text-obsidian-900 text-[9px] font-body font-bold tracking-widest uppercase px-2 py-0.5">
              {tp.new}
            </span>
          )}
          {artwork.sold && (
            <span className="bg-red-900/80 text-red-300 text-[9px] font-body font-bold tracking-widest uppercase px-2 py-0.5 border border-red-800">
              {tp.sold}
            </span>
          )}
          {artwork.featured && !artwork.new && !artwork.sold && (
            <span className="bg-gold-400/15 text-gold-400 text-[9px] font-body tracking-widest uppercase px-2 py-0.5 border border-gold-400/30">
              {tp.featured}
            </span>
          )}
        </div>

        {/* Type badge */}
        <span className="absolute top-3 right-3 font-body text-[9px] tracking-widest uppercase
                         text-cream/75 bg-white/70 px-2 py-0.5 border border-gold-400/20">
          {artwork.type === "tableau" ? tp.tableaux : tp.sculptures}
        </span>
      </Link>

      {/* ── Info ── */}
      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={href} className="flex-1 min-w-0">
            <h3 className="font-display text-base font-medium text-cream/90 leading-snug truncate
                           group-hover:text-gold-400 transition-colors duration-200">
              {artwork.title[locale]}
            </h3>
          </Link>
          <span className="font-display text-base font-medium text-gold-400 flex-shrink-0">
            {fmt(artwork.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-px bg-gold-400/40" />
          <Link href={`/artistes/${artwork.artistSlug}`}
            className="font-body text-[11px] text-cream/40 hover:text-gold-400 transition-colors">
            {artwork.artist}
          </Link>
          <span className="text-cream/20">·</span>
          <span className="font-body text-[11px] text-cream/30">{artwork.city}</span>
        </div>

        <p className="font-body text-[10px] text-cream/30 uppercase tracking-widest">{subInfo}</p>
        <p className="font-body text-[10px] text-cream/25">{details}</p>

        {/* Add to cart */}
        <button
          onClick={() => !artwork.sold && add(artwork)}
          disabled={artwork.sold || inCart}
          className={`
            mt-auto w-full py-2.5 text-[11px] font-body tracking-widest uppercase
            border transition-all duration-200
            ${artwork.sold
              ? "border-cream/10 text-cream/20 cursor-not-allowed"
              : inCart
                ? "border-gold-400/40 text-gold-400 bg-gold-400/5 cursor-default"
                : "border-gold-400/25 text-gold-400/70 hover:border-gold-400 hover:text-gold-400 hover:bg-gold-400/5"}
          `}
        >
          {artwork.sold ? tp.sold : inCart ? `✓ ${tp.inCart}` : tp.addToCart}
        </button>
      </div>
    </article>
  );
}
