"use client";

import React from "react";
import Link  from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar      from "@/components/Navbar";
import Footer      from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

export default function VendrePage() {
  const { t, dir } = useLanguage();
  const tv = t.sell;

  const perks = [
    { icon: "✦", label: tv.commission, value: tv.commissionValue },
    { icon: "◈", label: tv.support,    value: tv.supportValue    },
    { icon: "◇",
      label: dir === "rtl" ? "جامعون" : "Acheteurs",
      value: dir === "rtl" ? "8 500+" : "8 500+"
    },
    { icon: "❖",
      label: dir === "rtl" ? "مدن" : "Villes",
      value: "12"
    },
  ];

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      {/* Hero */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage:`repeating-linear-gradient(45deg,#D4AF37 0,#D4AF37 1px,transparent 0,transparent 50%)`, backgroundSize:"20px 20px" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{tv.sub}</p>
          <h1 className="font-display text-5xl md:text-7xl font-light text-gold-gradient mb-6 leading-tight">{tv.title}</h1>
          <p className="font-body text-base text-cream/45 max-w-lg mx-auto leading-relaxed">{tv.intro}</p>
        </div>
      </div>

      {/* Perks */}
      <div className="border-y border-gold-400/10 py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {perks.map((p, i) => (
              <div key={i} className="text-center">
                <span className="text-2xl text-gold-400/60 block mb-3">{p.icon}</span>
                <p className="font-display text-2xl font-light text-gold-gradient mb-1">{p.value}</p>
                <p className="font-body text-[10px] tracking-widest uppercase text-cream/35">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-20">
        <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-12 text-center">
          {dir === "rtl" ? "كيف يعمل" : "Comment ça marche"}
        </p>
        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {tv.steps.map((step, i) => (
            <div key={i}
              className="flex gap-5 p-6 border border-gold-400/10 bg-obsidian-800 hover:border-gold-400/30 transition-colors">
              <span className="font-display text-3xl font-light text-gold-400/25 flex-shrink-0 leading-none">{step.n}</span>
              <div>
                <h3 className="font-display text-lg font-medium text-cream/90 mb-2">{step.title}</h3>
                <p className="font-body text-sm text-cream/45 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <Link href="/contact" className="btn-gold text-center inline-block px-12">{tv.cta}</Link>
          <p className="font-body text-xs text-cream/25">
            {dir === "rtl" ? "بالنقر، أنت توافق على شروط الاستخدام." : "En cliquant, vous acceptez les conditions d'utilisation."}
          </p>
        </div>

        {/* Testimonial ornament */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4">
            <div className="w-24 h-px bg-gradient-to-r from-transparent to-gold-400/30" />
            <svg className="w-5 h-5 text-gold-400/40" viewBox="0 0 20 20" fill="currentColor">
              <polygon points="10,2 12.5,7.5 19,7.5 14,12 16,18 10,14.5 4,18 6,12 1,7.5 7.5,7.5" />
            </svg>
            <div className="w-24 h-px bg-gradient-to-l from-transparent to-gold-400/30" />
          </div>
          <blockquote className="mt-8 max-w-md mx-auto">
            <p className="font-display text-lg font-light text-cream/50 italic leading-relaxed">
              {dir === "rtl"
                ? "«لوحة مارك غيّرت طريقة بيعي لأعمالي — الآن لدي عملاء من المغرب وأوروبا.»"
                : "« Lawha Maroc a transformé la façon dont je vends mon art — j'ai maintenant des acheteurs du Maroc et d'Europe. »"}
            </p>
            <footer className="mt-4">
              <p className="font-body text-[11px] tracking-widest uppercase text-gold-400/50">Karim Benali — Fès</p>
            </footer>
          </blockquote>
        </div>
      </div>

      <Footer />
    </main>
  );
}
