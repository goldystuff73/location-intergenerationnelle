"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar      from "@/components/Navbar";
import Footer      from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

const VALUES_ICONS = ["✦", "◈", "◇"];

export default function AProposPage() {
  const { t, dir } = useLanguage();
  const ta = t.about;

  const values = [
    { title: ta.v1title, text: ta.v1text },
    { title: ta.v2title, text: ta.v2text },
    { title: ta.v3title, text: ta.v3text },
  ];

  const stats = [
    { value: "2020", label: { fr: "Fondée", ar: "تأسست", en: "Founded" } },
    { value: "340+", label: { fr: "Artistes", ar: "فنان", en: "Artists" } },
    { value: "12",   label: { fr: "Villes", ar: "مدينة", en: "Cities" } },
    { value: "8 500+", label: { fr: "Ventes", ar: "مبيعات", en: "Sales" } },
  ];

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      {/* Header */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage:`repeating-linear-gradient(45deg,#D4AF37 0,#D4AF37 1px,transparent 0,transparent 50%)`, backgroundSize:"20px 20px" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{ta.sub}</p>
          <h1 className="font-display text-5xl md:text-7xl font-light text-gold-gradient mb-8 leading-tight">{ta.title}</h1>
          <p className="font-body text-base text-cream/50 leading-relaxed max-w-2xl mx-auto">{ta.missionText}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="border-y border-gold-400/10 py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => {
              const locale = dir === "rtl" ? "ar" : "fr";
              return (
                <div key={i} className="text-center">
                  <p className="font-display text-4xl font-light text-gold-gradient mb-2">{s.value}</p>
                  <p className="font-body text-xs tracking-widest uppercase text-cream/35">
                    {s.label[locale as "fr" | "ar" | "en"]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{ta.mission}</p>
            <h2 className="font-display text-4xl font-light text-cream/90 mb-6 leading-tight">{ta.missionText}</h2>
          </div>
          {/* Decorative mandala */}
          <div className="flex justify-center opacity-40">
            <svg viewBox="0 0 200 200" fill="none" className="w-56 h-56">
              <circle cx="100" cy="100" r="95" stroke="#D4AF37" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="75" stroke="#D4AF37" strokeWidth="0.4" opacity="0.6" />
              {Array.from({length:12}).map((_,i)=>{
                const a=(i/12)*2*Math.PI-Math.PI/2;
                const r=75,cx=100+r*Math.cos(a),cy=100+r*Math.sin(a);
                return <circle key={i} cx={cx} cy={cy} r="2" fill="#D4AF37" opacity="0.5" />;
              })}
              <polygon points="100,30 112,66 150,66 120,88 132,124 100,104 68,124 80,88 50,66 88,66"
                fill="none" stroke="#D4AF37" strokeWidth="0.8" />
              <circle cx="100" cy="100" r="12" fill="none" stroke="#D4AF37" strokeWidth="0.6" />
              <circle cx="100" cy="100" r="4" fill="#D4AF37" opacity="0.6" />
            </svg>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          <div className="h-px bg-gold-400/10 mb-16" />
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-12 text-center">{ta.values}</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="p-6 border border-gold-400/10 bg-obsidian-800 hover:border-gold-400/30 transition-colors">
                <span className="text-2xl text-gold-400/60 mb-4 block">{VALUES_ICONS[i]}</span>
                <h3 className="font-display text-xl font-light text-cream/90 mb-3">{v.title}</h3>
                <p className="font-body text-sm text-cream/45 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
