"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export default function Hero() {
  const [images, setImages] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const { data, error } = await supabase.storage
      .from("hero-banners")
      .list("", { limit: 10 });

    if (error) {
      console.error(error);
      return;
    }

    // sort latest first
    const sorted = data.sort(
      (a: any, b: any) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    const urls = sorted.map((file: any) => {
      const { data } = supabase.storage
        .from("hero-banners")
        .getPublicUrl(file.name);

      return data.publicUrl;
    });

    setImages(urls);
  };

  // auto slider
  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images]);

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-8 md:pt-12 lg:pb-24">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* LEFT CONTENT (unchanged) */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              <span>New Season Essentials</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[0.9] mb-6 italic uppercase">
              Future Tech <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Right Now.
              </span>
            </h1>

            <p className="text-lg text-gray-500 max-w-xl mb-10 leading-relaxed">
              Upgrade your lifestyle with our curated electronics collection.
            </p>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-black uppercase hover:bg-gray-800 transition"
            >
              Shop Collection
              <ArrowRight size={20} />
            </Link>

            {/* badges */}
            <div className="mt-10 flex gap-6 opacity-50">
              <div className="flex items-center gap-2 text-xs font-bold">
                <ShieldCheck size={16} /> Warranty
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <Zap size={16} /> Fast Delivery
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="flex-1 relative w-full max-w-xl">
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl">

              {images.length > 0 && (
                <Image
                  src={images[current]}
                  alt="banner"
                  fill
                  className="object-cover transition-all duration-700"
                  priority
                />
              )}

              {/* dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-3 h-3 rounded-full cursor-pointer ${
                      i === current ? "bg-white" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>

              {/* badge */}
              <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-xl shadow">
                <p className="text-xs font-bold text-blue-600">Flash Deal</p>
                <p className="text-lg font-black">SALE</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}