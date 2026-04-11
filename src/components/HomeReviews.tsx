"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/* ── Curated featured reviews ─────────────────────────────────── */

const FEATURED = [
  {
    id: "hr1",
    author: "Sophie Marchand",
    city: "Paris",
    rating: 5,
    verified: true,
    artwork: { fr: "Lumières de Fès", ar: "أضواء فاس", en: "Lights of Fès" },
    type: "tableau" as const,
    text: {
      fr: "Une œuvre d'une beauté saisissante. Les tons dorés dialoguent parfaitement avec mon intérieur. Karim Benali est un maître de la lumière marocaine.",
      ar: "عمل فني ذو جمال مذهل. تتناغم الألوان الذهبية بشكل مثالي مع ديكور منزلي. كريم بن علي سيد الضوء المغربي.",
      en: "A breathtakingly beautiful piece. The golden tones fit perfectly with my interior. Karim Benali is a master of Moroccan light.",
    },
  },
  {
    id: "hr2",
    author: "Fatima Zahra Idrissi",
    city: "Marrakech",
    rating: 5,
    verified: true,
    artwork: { fr: "L'Appel du Muezzin", ar: "نداء المؤذن", en: "The Muezzin's Call" },
    type: "sculpture" as const,
    text: {
      fr: "Cette sculpture de Youssef El Mansouri est une véritable prouesse artistique. La finesse du travail est époustouflante.",
      ar: "هذا النحت ليوسف المنصوري إنجاز فني حقيقي. دقة العمل مذهلة.",
      en: "This sculpture by Youssef El Mansouri is a true artistic feat. The fineness of the work is breathtaking.",
    },
  },
  {
    id: "hr3",
    author: "Bernard Lacroix",
    city: "Paris",
    rating: 5,
    verified: true,
    artwork: { fr: "L'Appel du Muezzin", ar: "نداء المؤذن", en: "The Muezzin's Call" },
    type: "sculpture" as const,
    text: {
      fr: "Pièce maîtresse de ma collection. La patine du bronze est parfaite. Service impeccable de Lawha Maroc.",
      ar: "قطعة محورية في مجموعتي. طلاء البرونز مثالي. خدمة Lawha Maroc لا تشوبها شائبة.",
      en: "Centerpiece of my collection. The bronze patina is perfect. Impeccable service from Lawha Maroc.",
    },
  },
  {
    id: "hr4",
    author: "Nadia Belmonte",
    city: "Madrid",
    rating: 5,
    verified: true,
    artwork: { fr: "Jardin d'Hespérides", ar: "حديقة هسبريدس", en: "Garden of Hesperides" },
    type: "tableau" as const,
    text: {
      fr: "Fatima Ouarzazi capture l'âme de la médina comme personne. Ce tableau est une fenêtre ouverte sur le Maroc.",
      ar: "فاطمة أوارزازي تلتقط روح المدينة كما لا يفعل أحد. هذه اللوحة نافذة مفتوحة على المغرب.",
      en: "Fatima Ouarzazi captures the soul of the medina like no one else. This painting is an open window onto Morocco.",
    },
  },
  {
    id: "hr5",
    author: "Abdellah Benyoussef",
    city: "Salé",
    rating: 5,
    verified: true,
    artwork: { fr: "Désert Bleu", ar: "الصحراء الزرقاء", en: "Blue Desert" },
    type: "tableau" as const,
    text: {
      fr: "Chef-d'œuvre. Je suis collectionneur depuis 20 ans et c'est l'une des meilleures pièces que j'ai acquises.",
      ar: "تحفة فنية. أنا جامع لمدة 20 عاماً وهذه من أفضل القطع التي اقتنيتها.",
      en: "Masterpiece. I've been a collector for 20 years and this is one of the finest pieces I've acquired.",
    },
  },
  {
    id: "hr6",
    author: "Caroline Schmidt",
    city: "Frankfurt",
    rating: 5,
    verified: true,
    artwork: { fr: "Atlas Blanc", ar: "أطلس الأبيض", en: "White Atlas" },
    type: "sculpture" as const,
    text: {
      fr: "Investissement parfait. La pièce est encore plus imposante en réalité. Service de qualité irréprochable.",
      ar: "استثمار مثالي. القطعة أكثر إثارة للإعجاب في الواقع. خدمة عالية الجودة.",
      en: "Perfect investment. The piece is even more imposing in reality. Quality service beyond reproach.",
    },
  },
];

/* ── Star component ──────────────────────────────────────────── */

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-gold-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill={i < n ? "currentColor" : "none"}
          stroke="currentColor" strokeWidth="1">
          <polygon points="6,1 7.5,4.4 11.2,4.6 8.5,7.1 9.4,11 6,9 2.6,11 3.5,7.1 0.8,4.6 4.5,4.4" />
        </svg>
      ))}
    </span>
  );
}

/* ── Translations ────────────────────────────────────────────── */

const T = {
  sub:      { fr: "Ils nous font confiance",   ar: "يثقون بنا",              en: "They trust us"          },
  title:    { fr: "Ce que disent nos clients", ar: "ما يقوله عملاؤنا",       en: "What our clients say"   },
  desc:     {
    fr: "Des collectionneurs du monde entier font confiance à Lawha Maroc pour acquérir des œuvres authentiques.",
    ar: "يثق جامعون من مختلف أنحاء العالم بـ Lawha Maroc للحصول على أعمال فنية أصيلة.",
    en: "Collectors from around the world trust Lawha Maroc to acquire authentic artworks.",
  },
  verified: { fr: "Achat vérifié", ar: "شراء موثوق", en: "Verified purchase" },
  tableau:  { fr: "Tableau",       ar: "لوحة",        en: "Painting"         },
  sculpture:{ fr: "Sculpture",     ar: "منحوتة",      en: "Sculpture"        },
  stat1:    { fr: "clients satisfaits", ar: "عميل راضٍ",        en: "satisfied clients" },
  stat2:    { fr: "note moyenne",       ar: "متوسط التقييم",    en: "average rating"    },
  stat3:    { fr: "pays représentés",   ar: "دولة ممثلة",       en: "countries"         },
};

/* ── Main component ──────────────────────────────────────────── */

export default function HomeReviews() {
  const { locale, dir } = useLanguage();
  const [active, setActive] = useState(0);

  const current = FEATURED[active];
  const total   = FEATURED.length;

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  return (
    <section dir={dir} suppressHydrationWarning
      className="relative py-28 overflow-hidden bg-obsidian-900">

      {/* Top ornamental line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      {/* Background geometric ornament */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.025]">
        <svg viewBox="0 0 400 400" className="w-[600px] h-[600px]" fill="none" stroke="#D4AF37" strokeWidth="0.5">
          <polygon points="200,10 380,110 380,290 200,390 20,290 20,110" />
          <polygon points="200,40 355,125 355,275 200,360 45,275 45,125" />
          <circle cx="200" cy="200" r="120" />
          <circle cx="200" cy="200" r="80" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-400/40" />
            <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60">
              {T.sub[locale]}
            </p>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-400/40" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-gold-gradient mb-5">
            {T.title[locale]}
          </h2>
          <p className="font-body text-sm text-cream/40 max-w-xl mx-auto leading-relaxed">
            {T.desc[locale]}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mb-16 max-w-2xl mx-auto">
          {[
            { value: "340+", label: T.stat1[locale] },
            { value: "4.9",  label: T.stat2[locale] },
            { value: "18",   label: T.stat3[locale] },
          ].map((s) => (
            <div key={s.label} className="text-center border border-gold-400/10 bg-obsidian-800/60 py-5 px-4">
              <p className="font-display text-3xl font-light text-gold-gradient mb-1">{s.value}</p>
              <p className="font-body text-[10px] tracking-wider uppercase text-cream/30">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Featured review carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border border-gold-400/10 bg-obsidian-800/40 p-8 md:p-12">

            {/* Quote mark */}
            <div className="absolute top-6 left-8 font-display text-7xl text-gold-400/10 leading-none select-none">
              &ldquo;
            </div>

            {/* Type badge */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-body text-[10px] tracking-widest uppercase text-gold-400/50
                               border border-gold-400/20 px-3 py-1">
                {current.type === "tableau" ? T.tableau[locale] : T.sculpture[locale]}
              </span>
              <span className="font-body text-[10px] text-cream/30">—</span>
              <span className="font-body text-[10px] text-cream/30 italic">{current.artwork[locale]}</span>
            </div>

            {/* Stars */}
            <Stars n={current.rating} />

            {/* Review text */}
            <blockquote className="font-display text-xl md:text-2xl font-light text-cream/80 leading-relaxed
                                   mt-5 mb-8 italic">
              &ldquo;{current.text[locale]}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold-400/10 border border-gold-400/25
                                flex items-center justify-center
                                font-body text-sm font-medium text-gold-400/70">
                  {current.author.charAt(0)}
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-cream/70">{current.author}</p>
                  <p className="font-body text-[11px] text-cream/30">{current.city}</p>
                </div>
              </div>

              {current.verified && (
                <span className="flex items-center gap-1.5 font-body text-[10px] text-green-400/60">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="7" cy="7" r="6" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 7l2 2 3.5-3.5" />
                  </svg>
                  {T.verified[locale]}
                </span>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gold-400/10">
              <div className="flex gap-2">
                {FEATURED.map((_, i) => (
                  <button key={i} onClick={() => setActive(i)}
                    className={`transition-all duration-200 rounded-full
                      ${i === active ? "w-5 h-1.5 bg-gold-400" : "w-1.5 h-1.5 bg-cream/20 hover:bg-cream/40"}`}
                    aria-label={`Avis ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button onClick={prev}
                  className="w-8 h-8 border border-gold-400/20 text-cream/40
                             hover:border-gold-400/50 hover:text-gold-400
                             flex items-center justify-center transition-all duration-200 text-lg">
                  ‹
                </button>
                <button onClick={next}
                  className="w-8 h-8 border border-gold-400/20 text-cream/40
                             hover:border-gold-400/50 hover:text-gold-400
                             flex items-center justify-center transition-all duration-200 text-lg">
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mini grid — other reviews */}
        <div className="grid md:grid-cols-3 gap-4 mt-10 max-w-3xl mx-auto">
          {FEATURED.filter((_, i) => i !== active).slice(0, 3).map((r) => (
            <button key={r.id}
              onClick={() => setActive(FEATURED.indexOf(r))}
              className="text-left border border-gold-400/6 bg-obsidian-800/30
                         hover:border-gold-400/20 hover:bg-obsidian-800/60
                         p-4 transition-all duration-200 group">
              <Stars n={r.rating} />
              <p className="font-body text-xs text-cream/45 mt-2 leading-relaxed line-clamp-2 group-hover:text-cream/65 transition-colors">
                &ldquo;{r.text[locale]}&rdquo;
              </p>
              <p className="font-body text-[10px] text-cream/25 mt-2">{r.author} · {r.city}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom ornamental line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
    </section>
  );
}
