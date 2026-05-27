"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PromoSection() {
  const router = useRouter();

  const handleCategoryClick = (category: string) => {
    router.push(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="mt-10 md:mt-16 space-y-6 md:space-y-10 px-4 md:px-10">

      {/* 🔥 TOP GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Premium Fans */}
        <div
          onClick={() => handleCategoryClick("Fans")}
          className="relative h-[200px] md:h-[260px] rounded-2xl overflow-hidden group cursor-pointer bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 shadow-lg"
        >
          <Image
            src="/images/promo1.png"
            alt="Premium Fans"
            fill
            className="object-cover opacity-80 group-hover:scale-110 transition duration-700"
          />

          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />

          <div className="absolute bottom-5 left-5 text-white">
            <p className="text-xs uppercase tracking-widest opacity-80">
              Summer Essentials
            </p>
            <h3 className="text-xl md:text-2xl font-bold">
              Premium Fans
            </h3>

            <span className="mt-2 inline-block text-xs bg-white/20 px-3 py-1 rounded-full backdrop-blur">
              Shop Now →
            </span>
          </div>
        </div>

        {/* Ceiling Fans */}
        <div
          onClick={() => handleCategoryClick("Ceiling Fan")}
          className="relative h-[200px] md:h-[260px] rounded-2xl overflow-hidden group cursor-pointer bg-gray-100 border"
        >
          <Image
            src="/images/promo2.png"
            alt="Ceiling Fans"
            fill
            className="object-contain p-6 group-hover:scale-105 transition duration-700"
          />

          <div className="absolute bottom-5 left-5 text-gray-900">
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Cooling Solutions
            </p>
            <h3 className="text-xl md:text-2xl font-bold">
              Ceiling Fans
            </h3>

            <span className="mt-2 inline-block text-xs bg-black text-white px-3 py-1 rounded-full">
              Explore →
            </span>
          </div>
        </div>
      </div>

      {/* BIG BANNER */}
      <div className="relative rounded-3xl bg-gradient-to-r from-gray-900 to-gray-700 p-8 md:p-14 flex flex-col md:flex-row items-center justify-between overflow-hidden">

        {/* TEXT */}
        <div className="text-white max-w-xl z-10 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Upgrade Your <br />
            <span className="text-yellow-400">Home Electronics</span>
          </h2>

          <p className="mt-4 text-gray-300 text-sm md:text-lg">
            Discover top-selling appliances with premium quality and unbeatable prices.
          </p>

          <button
            onClick={() => router.push("/products")}
            className="mt-6 px-8 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition active:scale-95"
          >
            Shop Now
          </button>
        </div>

        {/* IMAGE */}
        <div className="relative w-full md:w-[400px] h-[220px] md:h-[300px] mt-6 md:mt-0">
          <Image
            src="/images/promo3.png"
            alt="Electronics"
            fill
            className="object-contain drop-shadow-2xl"
          />
        </div>

        {/* subtle glow */}
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-yellow-400/20 blur-3xl rounded-full" />
      </div>
    </section>
  );
}