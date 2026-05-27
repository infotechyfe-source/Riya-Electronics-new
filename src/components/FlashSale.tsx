"use client";

import { useEffect, useState } from "react";
import { Flame, Clock, Zap } from "lucide-react";

export default function FlashSale() {
  const SALE_DURATION = 7200;

  const [time, setTime] = useState<number>(SALE_DURATION);

  useEffect(() => {
    const storedEnd = localStorage.getItem("flashSaleEnd");

    if (storedEnd) {
      const remaining = Math.floor(
        (parseInt(storedEnd) - Date.now()) / 1000
      );
      setTime(remaining > 0 ? remaining : 0);
    } else {
      const endTime = Date.now() + SALE_DURATION * 1000;
      localStorage.setItem("flashSaleEnd", endTime.toString());
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const h = String(Math.floor(time / 3600)).padStart(2, "0");
    const m = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const s = String(time % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-3 py-2 flex items-center justify-between gap-2">

        {/* Left */}
        <div className="flex items-center gap-2 min-w-fit">
          <div className="bg-red-500/20 p-1.5 rounded-full">
            <Flame size={16} className="text-red-400" />
          </div>

          <span className="text-xs sm:text-sm font-semibold tracking-wide">
            Flash Sale
          </span>
        </div>

        {/* Timer (center) */}
        <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
          <Clock size={14} className="text-yellow-400" />

          <span className="text-xs sm:text-sm font-mono font-bold tracking-widest">
            {time > 0 ? formatTime() : "ENDED"}
          </span>
        </div>

        {/* Right CTA */}
        <button className="flex items-center gap-1 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs sm:text-sm font-bold hover:bg-yellow-300 transition">
          <Zap size={14} />
          Shop
        </button>
      </div>
    </section>
  );
}