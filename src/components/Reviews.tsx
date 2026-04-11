"use client";

import React, { useState } from "react";
import type { Review } from "@/data/reviews";
import { useLanguage } from "@/contexts/LanguageContext";

/* ─── Star helpers ────────────────────────────────────────────── */

function StarFilled({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor">
      <polygon points="7,1 8.8,5.1 13.3,5.4 9.9,8.3 11,12.8 7,10.3 3,12.8 4.1,8.3 0.7,5.4 5.2,5.1" />
    </svg>
  );
}

function StarHalf({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor">
      <defs>
        <clipPath id="half"><rect x="0" y="0" width="7" height="14" /></clipPath>
        <clipPath id="halfRight"><rect x="7" y="0" width="7" height="14" /></clipPath>
      </defs>
      <polygon points="7,1 8.8,5.1 13.3,5.4 9.9,8.3 11,12.8 7,10.3 3,12.8 4.1,8.3 0.7,5.4 5.2,5.1"
        clipPath="url(#half)" />
      <polygon points="7,1 8.8,5.1 13.3,5.4 9.9,8.3 11,12.8 7,10.3 3,12.8 4.1,8.3 0.7,5.4 5.2,5.1"
        clipPath="url(#halfRight)" opacity="0.25" />
    </svg>
  );
}

function StarEmpty({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" opacity="0.25">
      <polygon points="7,1 8.8,5.1 13.3,5.4 9.9,8.3 11,12.8 7,10.3 3,12.8 4.1,8.3 0.7,5.4 5.2,5.1" />
    </svg>
  );
}

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5 text-gold-400">
      {[1, 2, 3, 4, 5].map((n) => {
        if (rating >= n) return <StarFilled key={n} size={size} />;
        if (rating >= n - 0.5) return <StarHalf key={n} size={size} />;
        return <StarEmpty key={n} size={size} />;
      })}
    </span>
  );
}

/* ─── Date formatter ─────────────────────────────────────────── */

function fmtDate(iso: string, locale: string): string {
  const localeMap: Record<string, string> = { fr: "fr-FR", ar: "ar-MA", en: "en-GB" };
  return new Date(iso).toLocaleDateString(localeMap[locale] ?? "fr-FR", {
    year: "numeric", month: "long", day: "numeric",
  });
}

/* ─── Translations ───────────────────────────────────────────── */

const T = {
  title: { fr: "Avis clients",      ar: "آراء العملاء",      en: "Customer reviews"      },
  based: { fr: "Basé sur",          ar: "بناءً على",          en: "Based on"              },
  reviews: { fr: "avis",            ar: "تقييم",              en: "reviews"               },
  verified: { fr: "Achat vérifié",  ar: "شراء موثوق",         en: "Verified purchase"     },
  noReviews: { fr: "Aucun avis pour le moment.", ar: "لا توجد تقييمات بعد.", en: "No reviews yet." },
  showAll:  { fr: "Voir tous les avis", ar: "عرض جميع التقييمات", en: "Show all reviews" },
  collapse: { fr: "Afficher moins",     ar: "عرض أقل",             en: "Show less"         },
};

/* ─── Main component ─────────────────────────────────────────── */

interface Props {
  reviews: Review[];
}

export default function Reviews({ reviews }: Props) {
  const { locale } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const avg = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  // Rating breakdown
  const breakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    pct:   reviews.length > 0
      ? Math.round(reviews.filter((r) => r.rating === star).length / reviews.length * 100)
      : 0,
  }));

  const displayed = showAll ? reviews : reviews.slice(0, 3);

  if (reviews.length === 0) {
    return (
      <section className="py-8 border-t border-gold-400/10">
        <h3 className="font-display text-2xl font-light text-gold-gradient mb-4">{T.title[locale]}</h3>
        <p className="font-body text-sm text-cream/35">{T.noReviews[locale]}</p>
      </section>
    );
  }

  return (
    <section className="py-10 border-t border-gold-400/10">
      {/* Header */}
      <div className="mb-8">
        <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-2">{T.title[locale]}</p>
        <h3 className="font-display text-3xl font-light text-gold-gradient mb-6">
          {locale === "fr" ? "Ce que disent nos clients" : locale === "ar" ? "ما يقوله عملاؤنا" : "What our clients say"}
        </h3>
      </div>

      {/* Aggregate block */}
      <div className="flex flex-col sm:flex-row gap-8 mb-10 p-6 border border-gold-400/10 bg-obsidian-800">
        {/* Big score */}
        <div className="flex flex-col items-center justify-center sm:w-36 flex-shrink-0">
          <p className="font-display text-6xl font-light text-gold-gradient leading-none mb-2">
            {avg.toFixed(1)}
          </p>
          <StarRating rating={avg} size={16} />
          <p className="font-body text-[10px] text-cream/35 mt-2 text-center">
            {T.based[locale]} {reviews.length} {T.reviews[locale]}
          </p>
        </div>

        {/* Breakdown bars */}
        <div className="flex-1 space-y-2">
          {breakdown.map(({ star, count, pct }) => (
            <div key={star} className="flex items-center gap-3">
              <span className="font-body text-xs text-cream/50 w-4 text-right">{star}</span>
              <StarFilled size={11} />
              <div className="flex-1 h-1.5 bg-obsidian-700 rounded-none overflow-hidden">
                <div
                  className="h-full bg-gold-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="font-body text-[11px] text-cream/35 w-6">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Individual reviews */}
      <div className="space-y-5">
        {displayed.map((review) => (
          <article key={review.id}
            className="border border-gold-400/8 bg-obsidian-800/50 p-5 space-y-3
                       hover:border-gold-400/20 transition-colors duration-200">
            {/* Row 1: stars + verified badge */}
            <div className="flex items-center justify-between">
              <StarRating rating={review.rating} size={13} />
              {review.verified && (
                <span className="flex items-center gap-1.5 font-body text-[10px] tracking-wider text-green-400/70">
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="6" cy="6" r="5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 6l2 2 3.5-3.5" />
                  </svg>
                  {T.verified[locale]}
                </span>
              )}
            </div>

            {/* Review text */}
            <p className="font-body text-sm text-cream/70 leading-relaxed">
              &ldquo;{review.text[locale]}&rdquo;
            </p>

            {/* Row 3: author info */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                {/* Avatar initial */}
                <div className="w-7 h-7 rounded-full bg-gold-400/10 border border-gold-400/20
                                flex items-center justify-center
                                font-body text-[11px] font-medium text-gold-400/70">
                  {review.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-body text-xs font-medium text-cream/60">{review.author}</p>
                  <p className="font-body text-[10px] text-cream/30">{review.city}</p>
                </div>
              </div>
              <time className="font-body text-[10px] text-cream/25">
                {fmtDate(review.date, locale)}
              </time>
            </div>
          </article>
        ))}
      </div>

      {/* Show more / less */}
      {reviews.length > 3 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="font-body text-xs tracking-widest uppercase text-gold-400/60
                       hover:text-gold-400 transition-colors duration-200 border border-gold-400/15
                       hover:border-gold-400/35 px-6 py-2.5"
          >
            {showAll ? T.collapse[locale] : `${T.showAll[locale]} (${reviews.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
