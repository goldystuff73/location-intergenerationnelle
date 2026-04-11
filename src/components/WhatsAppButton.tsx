"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

/* ── Replace with real number ──────────────────────────────────
   Format: international without + or spaces, e.g. "212600000000"
   ────────────────────────────────────────────────────────────── */
const WHATSAPP_NUMBER = "212600000000";

const MESSAGES = {
  fr: "Bonjour, je suis intéressé(e) par une œuvre sur Lawha Maroc. Pouvez-vous m'aider ?",
  ar: "مرحباً، أنا مهتم بعمل فني على Lawha Maroc. هل يمكنكم مساعدتي؟",
  en: "Hello, I am interested in an artwork on Lawha Maroc. Can you help me?",
};

const TOOLTIP = {
  fr: "Discutez avec nous sur WhatsApp",
  ar: "تحدث معنا على واتساب",
  en: "Chat with us on WhatsApp",
};

export default function WhatsAppButton() {
  const { locale } = useLanguage();
  const [hovered, setHovered] = useState(false);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGES[locale])}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={TOOLTIP[locale]}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3
                 transition-all duration-300 group"
      style={{ filter: "drop-shadow(0 4px 20px rgba(37,211,102,0.35))" }}
    >
      {/* Tooltip */}
      <span
        className={`
          font-body text-xs text-obsidian-900 bg-[#25D366] px-3 py-1.5
          whitespace-nowrap pointer-events-none
          transition-all duration-200
          ${hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"}
        `}
      >
        {TOOLTIP[locale]}
      </span>

      {/* Button circle */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366]
                      flex items-center justify-center
                      hover:bg-[#20c55e] transition-colors duration-200
                      ring-2 ring-[#25D366]/30">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />

        {/* WhatsApp icon */}
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white relative z-10" aria-hidden="true">
          <path d="M16 2.9C8.8 2.9 3 8.7 3 15.9c0 2.3.6 4.5 1.8 6.5L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 2.9 16 2.9zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4c-1-1.7-1.6-3.7-1.6-5.8 0-5.9 4.8-10.7 10.8-10.7S26.8 10 26.8 15.9 22 26.6 16 26.6zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6 0-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4c0 1.4 1 2.7 1.2 2.9.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.7.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.2-.1-.5-.3z" />
        </svg>
      </div>
    </a>
  );
}
