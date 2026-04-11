"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar      from "@/components/Navbar";
import Footer      from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

export default function ContactPage() {
  const { t, dir }        = useLanguage();
  const tc                = t.contact;
  const [sent, setSent]   = useState(false);
  const [form, setForm]   = useState({ name:"", email:"", subject:"", message:"" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const FIELDS = [
    { id: "name" as const,    label: tc.name,    type: "text",  ph: tc.namePh,    rows: 0 },
    { id: "email" as const,   label: tc.email,   type: "email", ph: tc.emailPh,   rows: 0 },
    { id: "subject" as const, label: tc.subject, type: "text",  ph: tc.subjectPh, rows: 0 },
  ];

  return (
    <main className="bg-obsidian-900 min-h-screen" dir={dir} suppressHydrationWarning>
      <Navbar />
      <CartSidebar />

      <div className="max-w-2xl mx-auto px-6 lg:px-10 pt-36 pb-24">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-4">{tc.sub}</p>
          <h1 className="font-display text-5xl font-light text-gold-gradient">{tc.title}</h1>
        </div>

        {sent ? (
          <div className="text-center py-16 space-y-4">
            <svg className="w-14 h-14 mx-auto text-gold-400" fill="none" viewBox="0 0 56 56" stroke="currentColor" strokeWidth="1">
              <circle cx="28" cy="28" r="26" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 28l7 7 13-13" />
            </svg>
            <p className="font-display text-2xl font-light text-cream/90">{tc.success}</p>
            <p className="font-body text-sm text-cream/40">{tc.successDesc}</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-5">
            {FIELDS.map((f) => (
              <div key={f.id} className="flex flex-col gap-2">
                <label htmlFor={f.id}
                  className="font-body text-[11px] tracking-[0.25em] uppercase text-cream/40">
                  {f.label}
                </label>
                <input
                  id={f.id} type={f.type} required
                  value={form[f.id]} onChange={update(f.id)}
                  placeholder={f.ph}
                  className="bg-obsidian-800 border border-gold-400/15 px-5 py-3.5
                             font-body text-sm text-cream placeholder-cream/20
                             focus:outline-none focus:border-gold-400/50 transition-colors"
                />
              </div>
            ))}

            <div className="flex flex-col gap-2">
              <label htmlFor="message"
                className="font-body text-[11px] tracking-[0.25em] uppercase text-cream/40">
                {tc.message}
              </label>
              <textarea
                id="message" rows={5} required
                value={form.message} onChange={update("message")}
                placeholder={tc.messagePh}
                className="bg-obsidian-800 border border-gold-400/15 px-5 py-3.5
                           font-body text-sm text-cream placeholder-cream/20 resize-none
                           focus:outline-none focus:border-gold-400/50 transition-colors"
              />
            </div>

            <div className={`flex ${dir === "rtl" ? "justify-start" : "justify-end"} mt-2`}>
              <button type="submit" className="btn-gold px-10">{tc.send}</button>
            </div>
          </form>
        )}

        {/* Info cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-16">
          {[
            { icon:"📧", label:"Email",     value:"contact@lawhamaroc.ma" },
            { icon:"📱", label:"WhatsApp",  value:"+212 6 XX XX XX XX" },
            { icon:"📍", label:"Adresse",   value:"Casablanca, Maroc" },
          ].map((item) => (
            <div key={item.label} className="border border-gold-400/10 bg-obsidian-800 px-4 py-5 text-center">
              <span className="text-xl block mb-2">{item.icon}</span>
              <p className="font-body text-[10px] tracking-widest uppercase text-cream/30 mb-1">{item.label}</p>
              <p className="font-body text-xs text-cream/55">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
