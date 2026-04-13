import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Amiri } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CartProvider }     from "@/contexts/CartContext";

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
  title:       "Conecta Generaciones — Alquiler intergeneracional en España",
  description: "Plataforma para conectar estudiantes internacionales con personas mayores que viven solas. Alojamiento a precio simbólico a cambio de compañía y apoyo cotidiano.",
  keywords:    ["alquiler intergeneracional", "estudiantes internacionales", "personas mayores", "convivencia solidaria", "España"],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title:       "Conecta Generaciones",
    description: "Convivencia solidaria entre estudiantes internacionales y personas mayores en España.",
    locale:      "es_ES",
    type:        "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} ${amiri.variable} bg-obsidian-900 text-cream antialiased`}
        suppressHydrationWarning
      >
        <LanguageProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
