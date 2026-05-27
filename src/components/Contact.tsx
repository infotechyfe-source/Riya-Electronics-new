"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const helpOptions = [
  {
    title: "Product Support",
    description: "We're here to help you, every step of the way",
    link: "/support/product",
  },
  {
    title: "Order Support",
    description: "Place your order in just a few clicks",
    link: "/support/order",
  },
  {
    title: "Emailing Us",
    description: "Reach out to us anytime via email",
    link: "mailto:support@riyaelectronics.com",
  },
  {
    title: "Calling Us",
    description: "Speak with our team anytime",
    link: "tel:+14805550103",
  },
];

export default function NeedHelp() {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Section --- */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-light text-black">
            Need <span className="font-bold">Help?</span>
          </h2>
          <Link
            href="/support"
            className="bg-black text-white text-[10px] md:text-xs font-bold px-6 py-3 tracking-widest uppercase hover:bg-gray-800 transition shadow-sm"
          >
            Get Support
          </Link>
        </div>

        {/* --- Help Cards Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {helpOptions.map((option, index) => (
            <div
              key={index}
              className="bg-black text-white p-8 md:p-10 flex flex-col justify-between min-h-[300px] group hover:bg-[#111] transition-colors"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-medium leading-tight mb-4 max-w-[150px]">
                  {option.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
                  {option.description}
                </p>
              </div>

              <Link
                href={option.link}
                className="mt-8 w-10 h-10 bg-white rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-transform"
              >
                <ArrowRight size={20} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}