"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import Image from "next/image";

type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function GlobalSearch({
  open,
  onClose,
}: Props) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [open]);

  // Search products
  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("products")
        .select("id,name,image,price,category")
        .ilike("name", `%${query}%`)
        .limit(8);

      if (!error) {
        setProducts(data || []);
      }

      setLoading(false);
    };

    const delay = setTimeout(fetchProducts, 300);

    return () => clearTimeout(delay);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm">

      {/* Overlay */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Search Panel */}
      <div className="relative bg-white w-full max-w-3xl mx-auto mt-10 md:mt-20 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">

        {/* Top */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">

          <Search size={20} className="text-gray-400" />

          <input
            ref={inputRef}
            type="text"
            placeholder="Search premium products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 outline-none text-sm md:text-base"
          />

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[70vh] overflow-y-auto">

          {!query ? (
            <div className="py-20 text-center text-gray-400">
              Start typing to search products...
            </div>
          ) : loading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 animate-pulse"
                >
                  <div className="w-20 h-20 rounded-xl bg-gray-200" />

                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              No products found
            </div>
          ) : (
            <div className="p-3">

              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition"
                >

                  {/* Image */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">

                    <Image
                      src={
                        product.image ||
                        "/images/fallback.png"
                      }
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">

                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                      {product.category}
                    </p>

                    <h3 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-1">
                      {product.name}
                    </h3>

                    <p className="text-sm font-bold mt-2">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}