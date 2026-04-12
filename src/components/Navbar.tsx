"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart }     from "@/contexts/CartContext";

export default function Navbar() {
  const { t, dir }                  = useLanguage();
  const { count, openCart }         = useCart();
  const pathname                    = usePathname();
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close menu on navigation
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const navLinks = [
    { href: "/tableaux",   label: t.nav.tableaux   },
    { href: "/sculptures", label: t.nav.sculptures },
    { href: "/artistes",   label: t.nav.artists    },
    { href: "/a-propos",   label: t.nav.about      },
    { href: "/contact",    label: t.nav.contact    },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        dir={dir} suppressHydrationWarning
        className={`
          fixed top-0 inset-x-0 z-50
          transition-all duration-500
          ${scrolled
            ? "glass-dark border-b border-gold-400/20 py-3 shadow-[0_10px_28px_rgba(212,175,55,0.12)]"
            : "bg-transparent py-5"}
        `}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">

          {/* Logo */}
          <Logo size="md" />

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`
                    relative font-body text-sm tracking-widest uppercase
                    transition-colors duration-200
                    after:absolute after:bottom-[-4px] after:left-0 after:right-0
                    after:h-px after:bg-gold-400
                    after:transition-transform after:duration-300
                    ${isActive(link.href)
                      ? "text-gold-400 after:scale-x-100"
                      : "text-cream/75 hover:text-gold-500 after:scale-x-0 hover:after:scale-x-100 after:origin-center"}
                  `}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />

            {/* Cart */}
            <button
              onClick={openCart}
              aria-label={t.nav.cart}
              className="relative text-cream/70 hover:text-gold-500 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.4">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M4 4h2l2.4 8.6A2 2 0 008.33 15H16a2 2 0 001.96-1.6L19.5 7H6" />
                <circle cx="9" cy="18.5" r="1.2" fill="currentColor" />
                <circle cx="16" cy="18.5" r="1.2" fill="currentColor" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full
                                 bg-gold-400 text-obsidian-900 text-[9px] font-bold
                                 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <Link href="/vendre" className="btn-outline-gold text-xs py-2.5 px-6">
              {t.nav.sell}
            </Link>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <button onClick={openCart} className="relative text-cream/70 hover:text-gold-500 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="1.4">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M4 4h2l2.4 8.6A2 2 0 008.33 15H16a2 2 0 001.96-1.6L19.5 7H6" />
                <circle cx="9" cy="18.5" r="1.2" fill="currentColor" />
                <circle cx="16" cy="18.5" r="1.2" fill="currentColor" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full
                                 bg-gold-400 text-obsidian-900 text-[9px] font-bold
                                 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              className="flex flex-col gap-[5px] p-2"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <span className={`block h-px w-6 bg-gold-400 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
              <span className={`block h-px bg-gold-400 transition-all duration-200 ${menuOpen ? "w-0 opacity-0" : "w-5 opacity-100"}`} />
              <span className={`block h-px w-6 bg-gold-400 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        dir={dir} suppressHydrationWarning
        className={`
          lg:hidden fixed inset-0 z-40 glass-dark
          flex flex-col pt-24 pb-10 px-8 gap-8
          transition-all duration-300
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      >
        <div className="h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-display text-2xl font-light tracking-wider transition-colors duration-200
                ${isActive(link.href) ? "text-gold-500" : "text-cream/80 hover:text-gold-500"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="flex flex-col gap-4">
          <LanguageSwitcher />
          <Link href="/vendre" className="btn-gold text-center w-full">{t.nav.sell}</Link>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-[#2A241C]/20" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
