"use client";

import React, { useState, useCallback } from "react";
import ArtworkSvg, { type ArtworkView } from "./ArtworkSvg";
import type { Artwork } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

const VIEWS: ArtworkView[] = ["main", "detail", "room", "signature"];

const VIEW_LABELS: Record<ArtworkView, { fr: string; ar: string; en: string }> = {
  main:      { fr: "Vue principale", ar: "العرض الرئيسي",     en: "Main view"      },
  detail:    { fr: "Détail",         ar: "التفاصيل",          en: "Detail"         },
  room:      { fr: "En situation",   ar: "في الفضاء",         en: "In context"     },
  signature: { fr: "Signature",      ar: "التوقيع والطابع",   en: "Signature"      },
};

interface Props {
  artwork: Artwork;
}

export default function PhotoGallery({ artwork }: Props) {
  const { locale } = useLanguage();
  const [activeView, setActiveView] = useState<ArtworkView>("main");

  const handleKey = useCallback((e: React.KeyboardEvent) => {
    const idx = VIEWS.indexOf(activeView);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      setActiveView(VIEWS[(idx + 1) % VIEWS.length]);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      setActiveView(VIEWS[(idx - 1 + VIEWS.length) % VIEWS.length]);
    }
  }, [activeView]);

  return (
    <div className="space-y-3" onKeyDown={handleKey} tabIndex={0}
      aria-label="Galerie d'images" role="region">

      {/* Main display */}
      <div className="relative h-96 lg:h-[520px] overflow-hidden border border-gold-400/15
                       bg-gradient-to-br from-amber-50 via-orange-50 to-sky-100
                       focus-within:border-gold-400/30 transition-colors duration-300">
        <div className="absolute inset-0 opacity-40 zellige-bg" />
        <ArtworkSvg
          accent={artwork.accentColor}
          type={artwork.type}
          view={activeView}
          size="lg"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          {artwork.new && (
            <span className="bg-gold-400 text-obsidian-900 text-[10px] font-bold tracking-widest uppercase px-3 py-1">
              Nouveau
            </span>
          )}
          {artwork.sold && (
            <span className="bg-red-900/80 text-red-300 text-[10px] font-bold tracking-widest uppercase px-3 py-1 border border-red-800">
              Vendu
            </span>
          )}
        </div>

        {/* Type indicator */}
        <div className="absolute bottom-4 right-4 font-body text-[10px] tracking-widest uppercase
                         text-gold-700 border border-gold-400/30 px-3 py-1 bg-white/75 z-10">
          {artwork.type === "tableau" ? "Tableau" : "Sculpture"}
        </div>

        {/* View label */}
        <div className="absolute bottom-4 left-4 font-body text-[10px] tracking-widest uppercase
                         text-cream/75 border border-gold-400/25 px-3 py-1 bg-white/75 z-10">
          {VIEW_LABELS[activeView][locale]}
        </div>

        {/* Arrow navigation */}
        <button
          onClick={() => {
            const idx = VIEWS.indexOf(activeView);
            setActiveView(VIEWS[(idx - 1 + VIEWS.length) % VIEWS.length]);
          }}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10
                     w-8 h-8 flex items-center justify-center
                     bg-white/75 border border-gold-400/25
                     text-cream/70 hover:text-gold-500 hover:border-gold-400/45
                     transition-all duration-200"
          aria-label="Vue précédente"
        >
          ‹
        </button>
        <button
          onClick={() => {
            const idx = VIEWS.indexOf(activeView);
            setActiveView(VIEWS[(idx + 1) % VIEWS.length]);
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10
                     w-8 h-8 flex items-center justify-center
                     bg-white/75 border border-gold-400/25
                     text-cream/70 hover:text-gold-500 hover:border-gold-400/45
                     transition-all duration-200"
          aria-label="Vue suivante"
        >
          ›
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="grid grid-cols-4 gap-2">
        {VIEWS.map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`relative h-20 overflow-hidden border transition-all duration-200
                        bg-gradient-to-br from-amber-50 via-orange-50 to-sky-100
                        ${activeView === view
                          ? "border-gold-400/60 ring-1 ring-gold-400/30"
                          : "border-gold-400/10 hover:border-gold-400/30 opacity-60 hover:opacity-90"}`}
            aria-label={VIEW_LABELS[view][locale]}
            aria-pressed={activeView === view}
          >
            <span className="absolute inset-0 opacity-35 zellige-bg" />
            <ArtworkSvg
              accent={artwork.accentColor}
              type={artwork.type}
              view={view}
              size="sm"
            />
            {/* Active indicator dot */}
            {activeView === view && (
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2
                               w-1 h-1 rounded-full bg-gold-400" />
            )}
          </button>
        ))}
      </div>

      {/* View dots indicator */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {VIEWS.map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`transition-all duration-200 rounded-full
                        ${activeView === view
                          ? "w-4 h-1.5 bg-gold-400"
                          : "w-1.5 h-1.5 bg-cream/20 hover:bg-cream/40"}`}
            aria-label={VIEW_LABELS[view][locale]}
          />
        ))}
      </div>
    </div>
  );
}
