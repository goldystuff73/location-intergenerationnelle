"use client";

import React, { useState } from "react";
import Link        from "next/link";
import type { Artwork } from "@/types";
import { useLanguage }  from "@/contexts/LanguageContext";
import { useCart }      from "@/contexts/CartContext";
import { getReviewsForArtwork } from "@/data/reviews";
import PhotoGallery     from "./PhotoGallery";
import Reviews          from "./Reviews";
import ProductCard      from "./ProductCard";
import Navbar           from "./Navbar";
import Footer           from "./Footer";
import CartSidebar      from "./CartSidebar";

interface Props {
  artwork: Artwork;
  related: Artwork[];
}

export default function ProductDetail({ artwork, related }: Props) {
  const { locale, t, dir } = useLanguage();
  const { add, has }       = useCart();
  const tp = t.product;
  const inCart = has(artwork.id);
  const [inquirySent, setInquirySent] = useState(false);
  const artworkReviews = getReviewsForArtwork(artwork.id);

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-MA", {
      style: "currency", currency: "MAD", maximumFractionDigits: 0,
    }).format(n);

  const backHref  = artwork.type === "tableau" ? "/tableaux" : "/sculptures";
  const backLabel = artwork.type === "tableau" ? tp.backToTableaux : tp.backToSculptures;
  const artistHref = `/artistes/${artwork.artistSlug}`;

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-10 font-body text-xs text-cream/30">
          <Link href="/" className="hover:text-gold-400 transition-colors">Lawha Maroc</Link>
          <span>/</span>
          <Link href={backHref} className="hover:text-gold-400 transition-colors capitalize">
            {artwork.type === "tableau" ? tp.tableaux : tp.sculptures}
          </Link>
          <span>/</span>
          <span className="text-cream/60">{artwork.title[locale]}</span>
        </nav>

        {/* Main layout */}
        <div className="grid lg:grid-cols-2 gap-14 mb-20">

          {/* ── Left: Visual ── */}
          <div className="space-y-4">
            {/* Photo gallery with 4 views */}
            <PhotoGallery artwork={artwork} />

            {/* Info pills */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: artwork.type === "tableau" ? tp.medium : tp.material,
                  value: artwork.type === "tableau" ? artwork.medium[locale] : artwork.material[locale],
                },
                {
                  label: tp.dimensions,
                  value: artwork.type === "tableau"
                    ? `${artwork.widthCm} × ${artwork.heightCm} cm`
                    : `H${artwork.heightCm} × L${artwork.widthCm} × P${artwork.depthCm} cm`,
                },
                {
                  label: tp.year,
                  value: String(artwork.year),
                },
                artwork.type === "tableau"
                  ? { label: "Encadrement", value: artwork.framed ? tp.framed : tp.unframed }
                  : { label: tp.weight,     value: `${artwork.weightKg} kg` },
              ].map((item, i) => (
                <div key={i} className="border border-gold-400/10 bg-obsidian-800 px-4 py-3">
                  <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-1">{item.label}</p>
                  <p className="font-body text-sm text-cream/75">{item.value}</p>
                </div>
              ))}
              {artwork.type === "sculpture" && (
                <div className="col-span-2 border border-gold-400/10 bg-obsidian-800 px-4 py-3">
                  <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-1">{tp.edition}</p>
                  <p className="font-body text-sm text-cream/75">{artwork.edition[locale]}</p>
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Info & Actions ── */}
          <div className="flex flex-col gap-6">

            {/* Title & price */}
            <div>
              <p className="font-body text-[11px] tracking-[0.3em] uppercase text-gold-400/60 mb-3">
                {artwork.type === "tableau" ? tp.tableaux : tp.sculptures} — {artwork.city} — {artwork.year}
              </p>
              <h1 className="font-display text-4xl lg:text-5xl font-light text-gold-gradient leading-tight mb-4">
                {artwork.title[locale]}
              </h1>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-px w-8 bg-gold-400/40" />
                <Link href={artistHref} className="font-body text-sm text-cream/50 hover:text-gold-400 transition-colors">
                  {tp.byArtist} {artwork.artist}
                </Link>
              </div>
              <p className="font-display text-3xl font-light text-gold-gradient mt-4">{fmt(artwork.price)}</p>
            </div>

            <div className="h-px bg-gold-400/10" />

            {/* Description */}
            <div>
              <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-3">{tp.artworkDetails}</p>
              <p className="font-body text-sm text-cream/60 leading-relaxed">{artwork.description[locale]}</p>
            </div>

            <div className="h-px bg-gold-400/10" />

            {/* Actions */}
            <div className="space-y-3">
              {!artwork.sold ? (
                <>
                  <button
                    onClick={() => add(artwork)}
                    disabled={inCart}
                    className={`w-full py-4 font-body text-sm tracking-widest uppercase transition-all duration-200
                      ${inCart
                        ? "bg-gold-400/10 border border-gold-400/40 text-gold-400 cursor-default"
                        : "btn-gold"}`}
                  >
                    {inCart ? `✓ ${tp.inCart}` : tp.addToCart}
                  </button>
                  <button
                    onClick={() => setInquirySent(true)}
                    className="w-full btn-outline-gold py-4"
                  >
                    {inquirySent ? "✓ Demande envoyée" : tp.askInfo}
                  </button>
                </>
              ) : (
                <div className="w-full py-4 text-center font-body text-sm tracking-widest uppercase
                                text-red-400 border border-red-900 bg-red-950/20">
                  {tp.sold}
                </div>
              )}
              <Link href={artistHref}
                className="flex items-center justify-center gap-2 w-full py-3 font-body text-xs tracking-widest uppercase
                           text-cream/35 hover:text-gold-400 transition-colors border border-transparent hover:border-gold-400/15">
                {tp.contactArtist} →
              </Link>
            </div>

            <div className="h-px bg-gold-400/10" />

            {/* Guarantees */}
            {[
              { icon: "📦", label: tp.shipping,     text: tp.shippingText     },
              { icon: "🏷",  label: tp.authenticity, text: tp.authenticityText },
              { icon: "↩",  label: tp.returns,      text: tp.returnsText      },
            ].map((g) => (
              <div key={g.label} className="flex gap-4">
                <span className="text-xl flex-shrink-0 mt-0.5">{g.icon}</span>
                <div>
                  <p className="font-body text-xs font-medium text-cream/60 mb-0.5">{g.label}</p>
                  <p className="font-body text-xs text-cream/35 leading-relaxed">{g.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer reviews */}
        <Reviews reviews={artworkReviews} />

        {/* Back link */}
        <div className="mb-16 mt-6">
          <Link href={backHref} className="font-body text-sm text-cream/40 hover:text-gold-400 transition-colors">
            {backLabel}
          </Link>
        </div>

        {/* Related works */}
        {related.length > 0 && (
          <div>
            <div className="h-px bg-gold-400/10 mb-12" />
            <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-3">
              {tp.relatedWorks}
            </p>
            <h2 className="font-display text-3xl font-light text-gold-gradient mb-8">
              {locale === "fr" ? "Du même artiste" : locale === "ar" ? "من نفس الفنان" : "By the same artist"}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((a) => <ProductCard key={a.id} artwork={a} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
