"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { Flame, ArrowRight } from "lucide-react";

import ProductCard from "./ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  is_best_deal: boolean;
};

export default function DealsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_best_deal", true)
      .order("created_at", { ascending: false })
      .limit(8);

    if (error) {
      console.log(error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  };

  return (
    <section className="py-14 mx-auto px-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-10">

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={18} className="text-red-500" />

            <span className="uppercase tracking-[0.25em] text-xs font-semibold text-gray-500">
              Limited Offers
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-light tracking-tight">
            Deals Of The <span className="font-bold">Day</span>
          </h2>
        </div>

        <Link
          href="/products"
          className="hidden md:flex items-center gap-2 text-sm font-semibold border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
        >
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="bg-white border rounded-2xl overflow-hidden animate-pulse"
            >
              <div className="h-56 bg-gray-200" />

              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
                <div className="h-5 bg-gray-300 rounded w-1/3 mt-4" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (

        /* Empty State */
        <div className="bg-gray-50 border rounded-3xl py-20 text-center">
          <h3 className="text-xl font-semibold text-gray-800">
            No Deals Available
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            Check back later for exciting offers.
          </p>
        </div>

      ) : (
        <>
          {/* MOBILE */}
          <div className="flex gap-4 overflow-x-auto md:hidden pb-2 scrollbar-hide">
            {products.map((product) => (
              <div
                key={product.id}
                className="min-w-[220px]"
              >
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  brand={product.brand}
                />
              </div>
            ))}
          </div>

          {/* DESKTOP */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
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

          {/* Mobile View All */}
          <div className="mt-8 flex justify-center md:hidden">
            <Link
              href="/products"
              className="flex items-center gap-2 text-sm font-semibold border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
            >
              View All
              <ArrowRight size={16} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}