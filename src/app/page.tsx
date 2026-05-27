"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import HeroSlider from "@/components/HeroSlider";
import FlashSale from "@/components/FlashSale";
import { supabase } from "@/lib/supabaseClient";
import DealsSection from "@/components/DealsSection";
import TrendingSection from "@/components/TrendingSection";
import { RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import HomeFeatures from "@/components/ShopByCategory";
import WatchAndBuy from "@/components/WatchAndBuy";
import NeedHelp from "@/components/Contact";
import ShopByRooms from "@/components/ShopByRoom";
import ArrivalsAndDeals from "@/components/ArrivalsAndDeals";

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);

      if (error) {
        console.error("Error fetching:", error.message);
      } else {
        setAllProducts(data || []);
      }

      setLoading(false);
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    filter === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === filter);

  return (
    <main className="bg-[#f1f3f6] min-h-screen max-w-7xl">
      <HeroSlider />
      <FlashSale />
      <DealsSection />
      <HomeFeatures />
      <WatchAndBuy />
      <section className="mt-4 px-4">
        <div className="relative w-full h-[140px] sm:h-[200px] md:h-[260px] rounded-xl overflow-hidden shadow-lg">

          <Image
            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1600&auto=format&fit=crop"
            alt="Electronics deals banner"
            fill
            className="object-cover"
            priority
          />

          {/* Dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

          {/* Optional content overlay */}
          <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-8 text-white">
            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-yellow-300">
              Limited Time Offers
            </p>

            <h2 className="text-sm sm:text-xl md:text-2xl font-bold max-w-xs sm:max-w-md leading-snug">
              Upgrade your home with premium electronics
            </h2>

            <p className="text-[10px] sm:text-sm text-gray-200 mt-1 hidden sm:block">
              Best deals on smart appliances, lighting & more
            </p>

            <button className="mt-3 w-fit bg-yellow-400 text-black text-xs sm:text-sm font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-full hover:bg-yellow-300 transition">
              Shop Now
            </button>
          </div>

        </div>
      </section>
      <TrendingSection />
      <ArrivalsAndDeals />
      <ShopByRooms />
      <NeedHelp />
    </main>
  );
}