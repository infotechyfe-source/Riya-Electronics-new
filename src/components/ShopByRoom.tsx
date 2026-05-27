"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Living Room",
    image: "/images/cat-room.png", 
    link: "/search?room=living",
  },
  {
    id: 2,
    name: "Kids Bedroom",
    image: "/images/fan5.jpeg", 
    link: "/search?room=kids",
  },
  {
    id: 3,
    name: "Master Bedroom",
    image: "/additonal/ceiling71.jpeg", 
    link: "/search?room=master",
  },
];

export default function ShopByRooms() {
  return (
    <section className="py-16 bg-white w-full">
      <div className="max-w-7xl mx-auto px-6">
        {/* --- Header Section --- */}
        <div className="flex justify-between items-baseline mb-10">
          <h2 className="text-2xl md:text-3xl font-light tracking-widest text-black">
            SHOP BY <span className="font-bold">ROOMS</span>
          </h2>
          <Link
            href="/search"
            className="text-xs font-bold tracking-widest border-b-2 border-black pb-1 uppercase hover:text-gray-500 transition"
          >
            View All Product
          </Link>
        </div>

        {/* --- Rooms Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Link
              href={room.link}
              key={room.id}
              className="group relative aspect-[3/4] overflow-hidden" // Main container forces aspect ratio
            >
              {/* Background Image */}
              <Image
                src={room.image}
                alt={room.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Normal State Info (Room Name) */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/50 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight uppercase">
                  {room.name}
                </h3>
              </div>

              {/* HOVER OVERLAY (Matches the image) */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 gap-4">
                {/* The big '+' icon inside a circular border */}
                <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-500 delay-100">
                  <Plus size={36} className="text-white" strokeWidth={1.5} />
                </div>
                
                {/* 'SHOP NOW' Text */}
                <span className="text-sm md:text-base font-bold tracking-widest text-white uppercase mt-2">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}