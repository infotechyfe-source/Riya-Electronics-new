"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, } from "lucide-react";

import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, } from "react-icons/fa";

const socialLinks = [
  { icon: <FaFacebookF size={18} />, href: "#" },
  { icon: <FaInstagram size={18} />, href: "#" },
  { icon: <FaTwitter size={18} />, href: "#", },
  { icon: <FaYoutube size={18} />, href: "#", },
];

const quickLinks = [
  { name: "About Us", href: "/" },
  { name: "Contact", href: "/" },
  { name: "Our Products", href: "/products" },
  { name: "Terms & Conditions", href: "/" },
  { name: "Privacy Policy", href: "/" },
];

const categories = [
  {
    name: "Ceiling Fans",
    href: "/products?category=ceiling-air-fan",
  },
  {
    name: "Electric Stove",
    href: "/products?category=electric-stove",
  },
  {
    name: "Kitchen Products",
    href: "/products?category=kitchen",
  },
  {
    name: "Home Mandir",
    href: "/products?category=home-mandir",
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-[-20%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-0 right-[-20%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* TOP SECTION */}
      <div className="relative z-10 border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* LEFT */}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-semibold mb-4">
                Premium Electronics Store
              </p>

              <p className="text-gray-400 mt-6 max-w-xl leading-relaxed">
                Discover premium electronics, smart home appliances,
                ceiling fans, kitchen essentials and luxury products
                crafted for modern living.
              </p>

              {/* SOCIAL */}
              <div className="flex items-center gap-4 mt-8">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    className="w-11 h-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 shadow-2xl">

              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                Subscribe to get exclusive deals, premium launches
                and latest product updates directly to your inbox.
              </p>

              {/* INPUT */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm outline-none focus:border-white transition"
                />

                <button className="bg-white text-black rounded-2xl px-6 py-4 font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2">
                  Subscribe
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <Link href="/" className="flex item-center gap-2 justify-start">
              <Image
                src="/images/logo.png"
                alt="Riya Electronics"
                width={50}
                height={50}
                className="object-cover rounded-3xl" />
              <h2 className="text-2xl font-black tracking-tight">
                RIYA
                <span className="text-gray-500"> Electronics</span>
              </h2>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mt-6">
              Premium electronics & smart living products designed
              for luxury, comfort and innovation.
            </p>

            {/* TRUST */}
            <div className="mt-8 space-y-3">

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />

                <p className="text-sm text-gray-300">
                  Secure Payments
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500" />

                <p className="text-sm text-gray-300">
                  Fast Delivery
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />

                <p className="text-sm text-gray-300">
                  Premium Support
                </p>
              </div>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-all duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-[1px] bg-white transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Categories
            </h3>

            <ul className="space-y-4">
              {categories.map((cat, index) => (
                <li key={index}>
                  <Link
                    href={cat.href}
                    className="text-gray-400 hover:text-white transition-all duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-[1px] bg-white transition-all duration-300" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Contact Info
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Location
                  </p>

                  <p className="text-gray-400 text-sm mt-1">
                    Gujarat, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Phone
                  </p>

                  <p className="text-gray-400 text-sm mt-1">
                    +91 9265193877
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Email
                  </p>

                  <p className="text-gray-400 text-sm mt-1 break-all">
                    riyaelectronic.help@gmail.com
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 Riya Electronics. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link
              href="/"
              className="hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/"
              className="hover:text-white transition"
            >
              Terms
            </Link>

            <Link
              href="/"
              className="hover:text-white transition"
            >
              Support
            </Link>
          </div>
        </div>

      </div>

      {/* HUGE WATERMARK */}
      <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 pointer-events-none select-none opacity-[0.03]">
        <h1 className="text-[18vw] font-black whitespace-nowrap leading-none">
          RIYA
        </h1>
      </div>

    </footer>
  );
}