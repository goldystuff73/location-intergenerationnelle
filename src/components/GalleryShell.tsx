"use client";

import React, { useState, useMemo } from "react";
import type { Artwork }  from "@/types";
import { useLanguage }   from "@/contexts/LanguageContext";
import ProductCard       from "./ProductCard";

type SortKey = "newest" | "priceAsc" | "priceDesc";

interface Props {
  artworks: Artwork[];
  type:     "tableau" | "sculpture";
}

export default function GalleryShell({ artworks, type }: Props) {
  const { locale, t, dir } = useLanguage();
  const tf = t.filters;
  const tp = t.product;

  const [sort,          setSort]          = useState<SortKey>("newest");
  const [filterCity,    setFilterCity]    = useState("all");
  const [filterMedMat,  setFilterMedMat]  = useState("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [minPrice,      setMinPrice]      = useState(0);
  const [maxPrice,      setMaxPrice]      = useState(999999);

  // Unique values for filters
  const cities = useMemo(() => {
    const set = new Set(artworks.map((a) => a.city));
    return ["all", ...Array.from(set)];
  }, [artworks]);

  const medMats = useMemo(() => {
    const set = new Set(
      artworks.map((a) =>
        a.type === "tableau" ? a.medium[locale] : a.material[locale]
      )
    );
    return ["all", ...Array.from(set)];
  }, [artworks, locale]);

  const priceRange = useMemo(() => {
    const prices = artworks.map((a) => a.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [artworks]);

  const filtered = useMemo(() => {
    let list = [...artworks];
    if (filterCity !== "all")   list = list.filter((a) => a.city === filterCity);
    if (filterMedMat !== "all") list = list.filter((a) =>
      a.type === "tableau" ? a.medium[locale] === filterMedMat : a.material[locale] === filterMedMat
    );
    if (onlyAvailable) list = list.filter((a) => !a.sold);
    list = list.filter((a) => a.price >= minPrice && a.price <= (maxPrice || 999999));
    if (sort === "newest")   list.sort((a, b) => b.year - a.year);
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc")list.sort((a, b) => b.price - a.price);
    return list;
  }, [artworks, filterCity, filterMedMat, onlyAvailable, sort, minPrice, maxPrice, locale]);

  const resetFilters = () => {
    setFilterCity("all"); setFilterMedMat("all");
    setOnlyAvailable(false); setMinPrice(0); setMaxPrice(999999);
  };

  const hasActiveFilters = filterCity !== "all" || filterMedMat !== "all" || onlyAvailable || minPrice > 0 || maxPrice < 999999;

  const label = type === "tableau" ? tp.tableaux : tp.sculptures;
  const medMatKey = type === "tableau" ? tf.medium : tf.material;

  return (
    <div dir={dir} suppressHydrationWarning className="flex flex-col lg:flex-row gap-8">

      {/* ── Filters sidebar ── */}
      <aside className="lg:w-56 xl:w-64 flex-shrink-0">
        <div className="sticky top-28 space-y-6">

          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-body text-[11px] tracking-[0.3em] uppercase text-cream/50">{tf.filterBy}</h2>
            {hasActiveFilters && (
              <button onClick={resetFilters}
                className="font-body text-[10px] text-gold-400/70 hover:text-gold-400 tracking-wider uppercase transition-colors">
                {tf.resetFilters}
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="space-y-2">
            <p className="font-body text-[10px] tracking-widest uppercase text-cream/30">{tf.sortBy}</p>
            {(["newest","priceAsc","priceDesc"] as SortKey[]).map((s) => (
              <button key={s} onClick={() => setSort(s)}
                className={`flex items-center gap-2 w-full text-left font-body text-sm transition-colors
                  ${sort === s ? "text-gold-400" : "text-cream/40 hover:text-cream/70"}`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${sort === s ? "bg-gold-400" : "bg-cream/15"}`} />
                {tf[s]}
              </button>
            ))}
          </div>

          <div className="h-px bg-gold-400/10" />

          {/* Available only */}
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-colors
                            ${onlyAvailable ? "border-gold-400 bg-gold-400/10" : "border-cream/20 group-hover:border-gold-400/40"}`}
              onClick={() => setOnlyAvailable((v) => !v)}>
              {onlyAvailable && <svg className="w-2.5 h-2.5 text-gold-400" fill="none" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M1.5 5l2.5 2.5 4.5-4.5" />
              </svg>}
            </div>
            <span className="font-body text-sm text-cream/50 group-hover:text-cream/70 transition-colors">{tf.available}</span>
          </label>

          <div className="h-px bg-gold-400/10" />

          {/* City filter */}
          <div className="space-y-2">
            <p className="font-body text-[10px] tracking-widest uppercase text-cream/30">{tf.city}</p>
            {cities.map((c) => (
              <button key={c} onClick={() => setFilterCity(c)}
                className={`flex items-center gap-2 w-full text-left font-body text-sm transition-colors
                  ${filterCity === c ? "text-gold-400" : "text-cream/40 hover:text-cream/70"}`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${filterCity === c ? "bg-gold-400" : "bg-cream/15"}`} />
                {c === "all" ? tf.all : c}
              </button>
            ))}
          </div>

          <div className="h-px bg-gold-400/10" />

          {/* Medium/Material filter */}
          <div className="space-y-2">
            <p className="font-body text-[10px] tracking-widest uppercase text-cream/30">{medMatKey}</p>
            {medMats.map((m) => (
              <button key={m} onClick={() => setFilterMedMat(m)}
                className={`flex items-center gap-2 w-full text-left font-body text-xs leading-snug transition-colors
                  ${filterMedMat === m ? "text-gold-400" : "text-cream/35 hover:text-cream/60"}`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${filterMedMat === m ? "bg-gold-400" : "bg-cream/15"}`} />
                {m === "all" ? tf.all : m}
              </button>
            ))}
          </div>

          <div className="h-px bg-gold-400/10" />

          {/* Price range */}
          <div className="space-y-3">
            <p className="font-body text-[10px] tracking-widest uppercase text-cream/30">{tf.priceRange}</p>
            <div className="flex gap-2 items-center">
              <input type="number" value={minPrice || ""} onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                placeholder={String(priceRange.min)}
                className="w-full bg-obsidian-700 border border-gold-400/15 px-2 py-1.5
                           font-body text-xs text-cream/70 placeholder-cream/20
                           focus:outline-none focus:border-gold-400/40" />
              <span className="text-cream/20 text-xs">—</span>
              <input type="number" value={maxPrice < 999999 ? maxPrice : ""} onChange={(e) => setMaxPrice(Number(e.target.value) || 999999)}
                placeholder={String(priceRange.max)}
                className="w-full bg-obsidian-700 border border-gold-400/15 px-2 py-1.5
                           font-body text-xs text-cream/70 placeholder-cream/20
                           focus:outline-none focus:border-gold-400/40" />
            </div>
            <p className="font-body text-[10px] text-cream/25">MAD</p>
          </div>
        </div>
      </aside>

      {/* ── Grid ── */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <p className="font-body text-xs text-cream/35">
            <span className="text-gold-400 font-medium">{filtered.length}</span> {tf.results} {label.toLowerCase()}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <p className="font-display text-2xl font-light text-cream/25">{tf.noResults}</p>
            <button onClick={resetFilters} className="btn-outline-gold text-xs py-2">{tf.resetFilters}</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((a) => <ProductCard key={a.id} artwork={a} />)}
          </div>
        )}
      </div>
    </div>
  );
}
