import Navbar          from "@/components/Navbar";
import CartSidebar      from "@/components/CartSidebar";
import Hero             from "@/components/Hero";
import FeaturedArtworks from "@/components/FeaturedArtworks";
import Categories       from "@/components/Categories";
import FeaturedArtists  from "@/components/FeaturedArtists";
import HomeReviews      from "@/components/HomeReviews";
import Newsletter       from "@/components/Newsletter";
import Footer           from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative bg-obsidian-900 min-h-screen">
      <Navbar />
      <CartSidebar />
      <Hero />
      <FeaturedArtworks />
      <Categories />
      <FeaturedArtists />
      <HomeReviews />
      <Newsletter />
      <Footer />
    </main>
  );
}
