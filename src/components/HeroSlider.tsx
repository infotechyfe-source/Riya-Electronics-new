"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  image: string | null;
};

const fallbackSlides = [
  {
    id: "1",
    image: "/images/ceiling1.png",
    title: "Crafted to Inspire Living",
    subtitle: "TIMELESS DESIGNS. EXCEPTIONAL QUALITY. MADE JUST FOR YOU.",
    link: "/products?category=Fan",
  },
  {
    id: "2",
    image: "/images/stove1.png",
    title: "Smart Kitchen Elegance",
    subtitle: "INNOVATION MEETS STYLE IN EVERY DETAIL.",
    link: "/products?category=Electric Stove",
  },
];

export default function HeroSlider() {
  const [slides, setSlides] = useState<Slide[]>(fallbackSlides);
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  // Fetch Logic (Keep your existing Supabase logic)
  useEffect(() => {
    const fetchBanners = async () => {
      const { data, error } = await supabase
        .from("hero_banners")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setSlides(data.map((item) => ({ ...item })));
      }
    };
    fetchBanners();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const getImage = (img?: string | null) => {
    if (!img) return "/images/hero-fallback.jpg";
    if (img.startsWith("http") || img.startsWith("/")) return img;
    const { data } = supabase.storage.from("hero-banners").getPublicUrl(img);
    return data?.publicUrl;
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] md:h-[650px] bg-[#F3EEEA] overflow-hidden">
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          {/* Main Layout Grid */}
          <div className="grid grid-cols-12 w-full h-full items-center">

            {/* Left Arch Image */}
            <div className="hidden md:block col-span-3 h-[90%] relative">
              <div
                className="w-full h-full relative overflow-hidden"
                style={{ clipPath: 'ellipse(100% 70% at 0% 50%)' }}
              >
                <Image
                  src={getImage(slide.image)}
                  alt="Decorative left"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Center Content */}
            <div className="col-span-12 md:col-span-6 flex flex-col items-center text-center px-6">
              {/* Small Icon/Label */}
              <div className="mb-4 flex flex-col items-center">
                <div className="relative mb-4">
                  {/* Glow */}
                  <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />

                  {/* Main Container */}
                  <div className="relative rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#111827] border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden">

                    <Link href="/" className="shrink-0">
                      <img
                        src="/images/logo.png"
                        alt="Riya Electronics"
                        className="h-12 w-auto object-cover"
                      />
                    </Link>
                  </div>
                </div>
                <span className="tracking-[0.3em] text-[10px] sm:text-xs font-semibold text-gray-500 uppercase">
                  Premium Collection
                </span>
              </div>

              {/* Title - Serif Font */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#2C2C2C] leading-tight max-w-xl">
                {slide.title.split('Living')[0]}
                <span className="text-[#B59461]">Living</span>
              </h1>

              {/* Divider */}
              <div className="w-32 h-[1px] bg-gray-300 my-6 relative">
                <div className="absolute left-1/2 -top-1 -translate-x-1/2 w-2 h-2 bg-[#B59461] rotate-45" />
              </div>

              {/* Subtitle */}
              <p className="tracking-[0.15em] text-[10px] sm:text-xs md:text-sm font-medium text-gray-500 max-w-md leading-relaxed mb-8">
                {slide.subtitle}
              </p>

              {/* Action Button */}
              <button
                onClick={() => router.push(slide.link)}
                className="group flex items-center gap-4 bg-[#1A1A1A] text-white px-8 py-4 border border-[#B59461]/30 hover:border-[#B59461] transition-all duration-300"
              >
                <span className="text-xs tracking-widest font-bold uppercase">Explore Collection</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Arch Image */}
            <div className="hidden md:block col-span-3 h-[90%] relative">
              <div
                className="w-full h-full relative overflow-hidden"
                style={{ clipPath: 'ellipse(100% 70% at 100% 50%)' }}
              >
                <Image
                  src={getImage(slide.image)}
                  alt="Decorative right"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows (Refined) */}
      <button
        onClick={() => setCurrent(current === 0 ? slides.length - 1 : current - 1)}
        className="absolute left-6 top-1/2 z-20 -translate-y-1/2 text-gray-400 hover:text-black transition"
      >
        <ChevronLeft size={32} strokeWidth={1} />
      </button>

      <button
        onClick={() => setCurrent((current + 1) % slides.length)}
        className="absolute right-6 top-1/2 z-20 -translate-y-1/2 text-gray-400 hover:text-black transition"
      >
        <ChevronRight size={32} strokeWidth={1} />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${i === current ? "w-8 h-[2px] bg-[#B59461]" : "w-4 h-[2px] bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}