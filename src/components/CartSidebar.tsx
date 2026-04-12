"use client";

import React from "react";
import Link  from "next/link";
import { useCart }     from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import ArtworkSvg      from "./ArtworkSvg";

export default function CartSidebar() {
  const { items, total, count, isOpen, closeCart, remove } = useCart();
  const { locale, t, dir } = useLanguage();
  const tc = t.cart;

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-MA", {
      style: "currency", currency: "MAD", maximumFractionDigits: 0,
    }).format(n);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-[#2A241C]/25 transition-opacity duration-300
                    ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={closeCart}
      />

      {/* Panel */}
      <div
        dir={dir} suppressHydrationWarning
        className={`
          fixed top-0 bottom-0 z-50 w-full max-w-md
          bg-obsidian-800 border-l border-gold-400/15
          flex flex-col shadow-[-8px_0_34px_rgba(212,175,55,0.15)]
          transition-transform duration-400 ease-in-out
          ${dir === "rtl" ? "left-0 border-r border-l-0" : "right-0"}
          ${isOpen ? "translate-x-0" : dir === "rtl" ? "-translate-x-full" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold-400/15">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-xl font-light text-cream/90">{tc.title}</h2>
            {count > 0 && (
              <span className="w-6 h-6 border border-gold-400/40 bg-gold-400/10
                               text-gold-400 text-xs font-body font-medium flex items-center justify-center">
                {count}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="text-cream/40 hover:text-gold-400 transition-colors"
            aria-label="Fermer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
              <svg className="w-16 h-16 text-cream/10" fill="none" viewBox="0 0 64 64" stroke="currentColor" strokeWidth="1">
                <path strokeLinecap="round" d="M12 12h6l7.2 25.8A6 6 0 0025 46h28a6 6 0 005.9-4.8L63 22H18" />
                <circle cx="28" cy="54" r="3.5" /><circle cx="48" cy="54" r="3.5" />
              </svg>
              <p className="font-display text-lg font-light text-cream/40">{tc.empty}</p>
              <p className="font-body text-sm text-cream/25">{tc.emptyDesc}</p>
              <div className="flex gap-3 mt-2 flex-wrap justify-center">
                <Link href="/tableaux"   onClick={closeCart} className="btn-outline-gold text-xs py-2 px-4">{t.nav.tableaux}</Link>
                <Link href="/sculptures" onClick={closeCart} className="btn-outline-gold text-xs py-2 px-4">{t.nav.sculptures}</Link>
              </div>
            </div>
          ) : (
            items.map(({ artwork }) => (
              <div key={artwork.id}
                className="flex gap-4 p-3 border border-gold-400/10 bg-obsidian-900/50 hover:border-gold-400/25 transition-colors">
                {/* Thumb */}
                <div className="w-16 h-16 flex-shrink-0 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-sky-100" />
                  <div className="absolute inset-0 opacity-35 zellige-bg" />
                  <ArtworkSvg accent={artwork.accentColor} type={artwork.type} size="sm" />
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm font-medium text-cream/85 truncate">
                    {artwork.title[locale]}
                  </p>
                  <p className="font-body text-[11px] text-cream/40 mt-0.5">{artwork.artist}</p>
                  <p className="font-body text-sm text-gold-400 font-medium mt-1">{fmt(artwork.price)}</p>
                </div>
                {/* Remove */}
                <button
                  onClick={() => remove(artwork.id)}
                  className="text-cream/25 hover:text-red-400 transition-colors flex-shrink-0 self-start mt-0.5"
                  aria-label="Retirer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gold-400/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-cream/50">{tc.subtotal}</span>
              <span className="font-display text-xl font-light text-gold-gradient">{fmt(total)}</span>
            </div>
            <Link
              href="/contact"
              onClick={closeCart}
              className="btn-gold w-full text-center block"
            >
              {tc.contactUs}
            </Link>
            <button
              onClick={closeCart}
              className="w-full text-center font-body text-xs tracking-widest uppercase text-cream/35 hover:text-cream/60 transition-colors py-1"
            >
              {tc.continue}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
