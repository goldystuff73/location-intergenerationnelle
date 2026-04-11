import Navbar       from "@/components/Navbar";
import Footer        from "@/components/Footer";
import CartSidebar   from "@/components/CartSidebar";
import GalleryShell  from "@/components/GalleryShell";
import { tableaux }  from "@/data/tableaux";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tableaux — Lawha Maroc",
  description: "Découvrez notre collection de tableaux : huiles, aquarelles, calligraphies et acryliques des meilleurs artistes marocains.",
};

export default function TableauxPage() {
  return (
    <main className="bg-obsidian-900 min-h-screen">
      <Navbar />
      <CartSidebar />

      {/* Page header */}
      <div className="relative pt-32 pb-16 border-b border-gold-400/10">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `repeating-linear-gradient(45deg,#D4AF37 0,#D4AF37 1px,transparent 0,transparent 50%)`, backgroundSize:"20px 20px" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400/60 mb-3">Lawha Maroc</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-gold-gradient mb-4">Tableaux</h1>
          <p className="font-body text-sm text-cream/40 max-w-lg">
            Peintures, aquarelles, calligraphies et techniques mixtes. {tableaux.length} œuvres disponibles.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <GalleryShell artworks={tableaux} type="tableau" />
      </div>

      <Footer />
    </main>
  );
}
