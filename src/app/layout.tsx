import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Amiri } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CartProvider }     from "@/contexts/CartContext";
import WhatsAppButton       from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600", "700"],
  style:    ["normal", "italic"],
  variable: "--font-cormorant",
  display:  "swap",
});

const inter = Inter({
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600"],
  variable: "--font-inter",
  display:  "swap",
});

const amiri = Amiri({
  subsets:  ["arabic", "latin"],
  weight:   ["400", "700"],
  style:    ["normal", "italic"],
  variable: "--font-amiri",
  display:  "swap",
});

export const metadata: Metadata = {
  title:       "Lawha Maroc — Marketplace d'Art Marocain",
  description: "Découvrez et achetez des œuvres d'art marocaines authentiques. Peintures, calligraphie, zellige et artisanat des meilleurs artistes du Maroc.",
  keywords:    ["art marocain", "marketplace", "peinture", "calligraphie", "zellige", "artisanat", "Maroc"],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title:       "Lawha Maroc",
    description: "Marketplace d'art marocain authentique",
    locale:      "fr_MA",
    type:        "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} ${amiri.variable} bg-obsidian-900 text-cream antialiased`}
        suppressHydrationWarning
      >
        <LanguageProvider>
          <CartProvider>
            {children}
            <WhatsAppButton />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
