"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Fan,
  ChefHat,
  Flame,
  Home,
} from "lucide-react";

const ArrivalsAndDeals = () => {
  const categories = [
    {
      title: "Luxury Sofa",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200",
      height: "large",
    },
    {
      title: "Crystal Chandelier",
      image:
        "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=800",
      height: "small",
    },
    {
      title: "Premium Ceiling Fan",
      image:
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800",
      height: "small",
    },
    {
      title: "Modern Home Decor",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800",
      height: "medium",
    },
  ];

  const featureItems = [
    {
      name: "Electric Stove",
      icon: Flame,
    },
    {
      name: "Ceiling Fan",
      icon: Fan,
    },
    {
      name: "Kitchen",
      icon: ChefHat,
    },
    {
      name: "Home Decor",
      icon: Home,
    },
  ];

  return (
    <section className="w-full bg-[#f8fafc] py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">

        {/* ========================================================= */}
        {/* NEW ARRIVALS SECTION */}
        {/* ========================================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 auto-rows-[260px]">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center lg:pr-8">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 w-fit mb-6">
              <Sparkles size={16} className="text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">
                New Collection
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">
              NEW
              <br />
              ARRIVALS
            </h2>

            <p className="mt-5 text-gray-500 leading-relaxed">
              Explore premium furniture, home electronics, decor, and luxury
              essentials crafted for modern living.
            </p>

            <button className="group mt-8 h-14 px-6 rounded-2xl bg-black text-white font-semibold flex items-center gap-3 w-fit hover:bg-blue-600 transition-all duration-300">
              View All Products

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* MAIN LARGE CARD */}
          <div className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-[28px] group shadow-xl">

            <Image
              src={categories[0].image}
              alt={categories[0].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-300 mb-3">
                    Featured Product
                  </p>

                  <h3 className="text-3xl md:text-4xl font-black text-white leading-tight">
                    Luxury U Shape
                    <br />
                    Sofa Collection
                  </h3>
                </div>

                <button className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <ArrowRight size={22} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT TOP */}
          <div className="relative overflow-hidden rounded-[24px] group shadow-lg">

            <Image
              src={categories[1].image}
              alt={categories[1].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-300 mb-2">
                  Lighting
                </p>

                <h3 className="text-xl font-bold text-white">
                  Crystal
                  <br />
                  Chandelier
                </h3>
              </div>

              <ArrowRight className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
            </div>
          </div>

          {/* RIGHT BOTTOM */}
          <div className="relative overflow-hidden rounded-[24px] group shadow-lg">

            <Image
              src={categories[2].image}
              alt={categories[2].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-300 mb-2">
                  Cooling
                </p>

                <h3 className="text-xl font-bold text-white">
                  Premium
                  <br />
                  Ceiling Fan
                </h3>
              </div>

              <ArrowRight className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* ANNIVERSARY FESTIVAL BANNER */}
        {/* ========================================================= */}

        <div className="relative overflow-hidden rounded-[36px] bg-black min-h-[550px] md:min-h-[620px]">

          {/* BG IMAGE */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1585338107529-13afc5f0141f?q=80&w=1600"
              alt="Festival Banner"
              fill
              priority
              className="object-cover scale-105"
            />
          </div>

          {/* OVERLAYS */}
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />

          {/* GLOW */}
          <div className="absolute top-[-100px] right-[-100px] w-[320px] h-[320px] bg-yellow-400/20 blur-3xl rounded-full" />
          <div className="absolute bottom-[-120px] left-[-100px] w-[300px] h-[300px] bg-blue-500/20 blur-3xl rounded-full" />

          {/* GRID */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* CONTENT */}
          <div className="relative z-10 h-full px-6 md:px-14 py-12 flex flex-col justify-between">

            {/* TOP */}
            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 backdrop-blur-xl">
                <Sparkles size={16} className="text-yellow-400" />

                <span className="text-yellow-300 text-sm font-semibold">
                  Anniversary Mega Sale
                </span>
              </div>

              <div className="text-gray-300 text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Live Offers Available
              </div>
            </div>

            {/* CENTER */}
            <div className="max-w-3xl py-10">

              <p className="text-xl md:text-2xl text-gray-300 mb-5 tracking-wide">
                Upgrade Your Home With
              </p>

              <h1 className="text-5xl font-black leading-none text-white tracking-[-3px]">
                SMART
                <br />
                ELECTRONICS
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-6">

                <span className="text-yellow-400 text-3xl md:text-5xl italic font-serif">
                  Deal Festival
                </span>

                <div className="h-[2px] w-16 bg-yellow-400/40" />

                <span className="uppercase tracking-[0.3em] text-xs text-gray-400">
                  Up To 70% Off
                </span>
              </div>

              <p className="mt-8 text-gray-400 text-lg max-w-2xl leading-relaxed">
                Discover premium appliances, smart home products, kitchen
                essentials, and luxury electronics with unbeatable anniversary
                offers.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-10">

                <button className="group h-14 px-8 rounded-2xl bg-yellow-400 text-black font-bold flex items-center gap-3 hover:scale-105 transition-all duration-300 shadow-2xl shadow-yellow-400/20">
                  Shop Now

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <button className="h-14 px-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold hover:bg-white/10 transition-all">
                  Explore Products
                </button>
              </div>
            </div>

            {/* BOTTOM CATEGORY ROW */}
            <div className="flex flex-wrap gap-4">

              {featureItems.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <div
                    key={idx}
                    className="group relative overflow-hidden px-5 py-4 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl hover:bg-white/[0.08] transition-all duration-300 cursor-pointer min-w-[170px]"
                  >

                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/10 group-hover:to-transparent transition-all duration-500" />

                    <div className="relative flex items-center gap-4">

                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                        <Icon className="text-black" size={22} />
                      </div>

                      <div>
                        <p className="text-white font-semibold text-sm">
                          {item.name}
                        </p>

                        <p className="text-gray-400 text-xs mt-1">
                          Premium Collection
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* VIEW ALL */}
              <button className="group px-6 py-4 rounded-2xl border border-yellow-400/20 bg-yellow-400/10 backdrop-blur-xl hover:bg-yellow-400 hover:text-black transition-all duration-300 flex items-center gap-4">

                <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center text-white">
                  <ArrowRight size={18} />
                </div>

                <div className="text-left">
                  <p className="font-bold text-sm text-white">View All</p>
                  
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArrivalsAndDeals;