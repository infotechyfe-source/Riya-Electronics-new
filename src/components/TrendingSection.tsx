"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ProductCard from "./ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  description: string;
  badge?: string;
  created_at: string;
};

const categories = ["Ceiling Air Fan", "Sofa Set", "Electric Stove", "Shower Set", "Jacuzzi"];

export default function TrendingSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Ceiling Air Fan");

  const fetchTrending = async (category: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category", category) // Filter by category as seen in image
      .order("created_at", { ascending: false })
      .limit(4);

    if (error) {
      console.error("Trending fetch error:", error.message);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTrending(activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-light tracking-widest uppercase mb-6">
          EXPLORE OUR <span className="font-bold">SIGNATURE COLLECTIONS</span>
        </h2>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1 text-[10px] font-bold uppercase border transition-all rounded-full ${activeCategory === cat
                  ? "bg-black text-white border-black"
                  : "bg-transparent text-gray-500 border-gray-200 hover:border-black"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading / Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="bg-white border rounded-2xl overflow-hidden animate-pulse"
              >
                {/* Image Skeleton */}
                <div className="h-56 bg-gray-200" />

                {/* Content */}
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                  <div className="h-5 bg-gray-300 rounded w-1/3 mt-4" />

                  {/* Button */}
                  <div className="h-10 bg-gray-200 rounded-lg mt-6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                brand={product.brand}
              />
            ))}
          </div>
        )}

        {/* Footer Button */}
        <div className="mt-12">
          <button className="bg-black text-white text-[10px] font-bold px-8 py-3 tracking-widest uppercase hover:bg-gray-800 transition">
            EXPLORE BEST SELLER
          </button>
        </div>
      </div>
    </section>
  );
}