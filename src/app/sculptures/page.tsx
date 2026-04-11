import Navbar       from "@/components/Navbar";
import Footer        from "@/components/Footer";
import CartSidebar   from "@/components/CartSidebar";
import GalleryShell  from "@/components/GalleryShell";
import { sculptures } from "@/data/sculptures";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sculptures — Lawha Maroc",
  description: "Découvrez notre collection de sculptures : bronzes, céramiques, bois sculptés et plâtres des meilleurs artistes marocains.",
};

export default function SculpturesPage() {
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
          <h1 className="font-display text-5xl md:text-6xl font-light text-gold-gradient mb-4">Sculptures</h1>
          <p className="font-body text-sm text-cream/40 max-w-lg">
            Bronzes, céramiques, bois sculptés et arts plastiques tridimensionnels. {sculptures.length} œuvres disponibles.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <GalleryShell artworks={sculptures} type="sculpture" />
      </div>

      <Footer />
    </main>
  );
}
