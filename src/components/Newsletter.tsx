"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Newsletter() {
  const { t, dir } = useLanguage();
  const l = t.newsletter;
  const [email, setEmail]         = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section
      dir={dir} suppressHydrationWarning
      className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f0a00 0%, #0A0A0A 50%, #000a0f 100%)" }}
    >
      {/* Pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D4AF37 0, #D4AF37 1px, transparent 0, transparent 50%)`,
          backgroundSize: "20px 20px",
        }}
      />
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] rounded-full
                        bg-[radial-gradient(ellipse,rgba(212,175,55,0.07)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Top ornament */}
        <div className="flex items-center gap-4 justify-center mb-8">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-400/50" />
          <svg className="w-4 h-4 text-gold-400/70" viewBox="0 0 16 16" fill="currentColor">
            <polygon points="8,1 9.8,5.8 15,5.8 10.8,8.8 12.5,14 8,11 3.5,14 5.2,8.8 1,5.8 6.2,5.8" />
          </svg>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-400/50" />
        </div>

        <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{l.sub}</p>
        <h2 className="font-display text-4xl md:text-5xl font-light tracking-wide text-gold-gradient mb-6">{l.title}</h2>
        <p className="font-body text-sm text-cream/45 leading-relaxed mb-10">{l.desc}</p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 py-4 text-gold-400">
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="10" cy="10" r="8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.5 10l2.5 2.5 4.5-4.5" />
            </svg>
            <span className="font-body text-sm tracking-wide">{l.success}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}
            className={`flex flex-col sm:flex-row gap-3 ${dir === "rtl" ? "sm:flex-row-reverse" : ""}`}>
            <input
              type="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder={l.placeholder}
              className="flex-1 bg-obsidian-800 border border-gold-400/20 px-5 py-3.5
                         font-body text-sm text-cream placeholder-cream/25
                         focus:outline-none focus:border-gold-400/50 focus:bg-obsidian-700
                         transition-all duration-200"
            />
            <button type="submit" className="btn-gold flex-shrink-0">{l.cta}</button>
          </form>
        )}

        <p className="font-body text-[10px] text-cream/25 mt-4 tracking-wide">{l.privacy}</p>
      </div>
    </section>
  );
}
