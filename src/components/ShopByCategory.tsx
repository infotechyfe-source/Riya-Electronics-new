"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Wind,
  Zap,
  Gauge,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";

type Category = {
  name: string;
  image: string;
};

const features = [
  {
    icon: <Wind size={22} />,
    text: "2X Quieter Than Regular Fans",
  },
  {
    icon: <Zap size={22} />,
    text: "Energy Efficient BLDC Motor",
  },
  {
    icon: <Gauge size={22} />,
    text: "High Air Delivery For Faster Cooling",
  },
];

export default function HomeFeatures() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("category, image")
      .not("category", "is", null);

    if (error) {
      console.log("Category Fetch Error:", error.message);
      setLoading(false);
      return;
    }

    const uniqueCategories = Array.from(
      new Map(
        data.map((item: any) => [
          item.category,
          {
            name: item.category,
            image: item.image,
          },
        ])
      ).values()
    ).slice(0, 5);

    setCategories(uniqueCategories);
    setLoading(false);
  };

  return (
    <section className="w-full bg-white overflow-hidden">
      {/* ================= SHOP BY CATEGORY ================= */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[11px] tracking-[0.4em] text-gray-400 uppercase mb-3">
            Premium Collections
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-light tracking-wide">
            SHOP BY{" "}
            <span className="font-bold">
              CATEGORY
            </span>
          </h2>
        </div>

        {/* Categories */}
        <div className="relative">

          {/* Left Arrow */}
          <button className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl border border-gray-100 w-12 h-12 rounded-full items-center justify-center hover:scale-110 transition">
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow */}
          <button className="hidden xl:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl border border-gray-100 w-12 h-12 rounded-full items-center justify-center hover:scale-110 transition">
            <ChevronRight size={22} />
          </button>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-10">

            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center animate-pulse"
                  >
                    <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full bg-gray-200" />

                    <div className="w-24 h-3 bg-gray-200 rounded mt-5" />
                  </div>
                ))
              : categories.map((cat) => (
                  <div
                    key={cat.name}
                    className="group flex flex-col items-center"
                  >
                    {/* Circle Image */}
                    <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full p-[3px] bg-gradient-to-br from-gray-200 via-white to-gray-300 shadow-lg group-hover:shadow-2xl transition-all duration-500">

                      <div className="relative w-full h-full rounded-full overflow-hidden bg-[#f7f7f7]">

                        <Image
                          src={cat.image || "/images/placeholder.png"}
                          alt={cat.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500" />
                      </div>
                    </div>

                    {/* Category Name */}
                    <p className="mt-5 text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-center text-gray-800 leading-relaxed px-2">
                      {cat.name}
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* ================= BANNER ================= */}

      <div
        className="relative overflow-hidden"
        style={{
          clipPath:
            "polygon(0 0, 45% 0, 58% 8%, 100% 8%, 100% 100%, 0 100%)",
        }}
      >

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/promo3.png"
            alt="Background"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Dark Overlay */}
        <div
          className="absolute inset-0 bg-black/55"
          style={{
            clipPath:
              "polygon(0 0, 45% 0, 58% 8%, 100% 8%, 100% 100%, 0 100%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 md:py-28">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="text-center md:text-left">

              <p className="text-[11px] uppercase tracking-[0.4em] text-gray-300 mb-4">
                Smart Cooling Technology
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold uppercase leading-[1.1] text-white">
                Silence & <br />
                Savings
              </h2>

              <h3 className="text-2xl sm:text-3xl md:text-5xl font-extralight text-gray-200 mt-2">
                Together
              </h3>

              <p className="mt-6 text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed mx-auto md:mx-0">
                Experience next-generation cooling with whisper-quiet
                performance, premium airflow technology, and energy-efficient
                innovation crafted for modern homes.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

                {features.map((feat, i) => (
                  <div
                    key={i}
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white mb-4 mx-auto md:mx-0">
                      {feat.icon}
                    </div>

                    <p className="text-xs font-semibold tracking-wide text-gray-200 leading-relaxed">
                      {feat.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-center">

              <div className="relative w-full max-w-[280px] sm:max-w-[360px] md:max-w-[500px] aspect-[4/5]">

                {/* Glow */}
                <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full scale-90" />

                <Image
                  src="/images/promo2.png"
                  alt="Comfort"
                  fill
                  priority
                  className="object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}