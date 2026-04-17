"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Search, 
  Home, 
  Package, 
  ClipboardList 
} from "lucide-react";

export default function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "Products", href: "/products", icon: <Package size={18} /> },
    { name: "Orders", href: "/orders", icon: <ClipboardList size={18} /> },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? "shadow-lg" : ""
    }`}>
      
      {/* 1. Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-center text-xs md:text-sm py-1.5 font-medium tracking-wide">
        🚀 Free Delivery on Orders Above ₹999
      </div>

      {/* 2. Main Navbar */}
      <nav className="bg-black/95 backdrop-blur-md text-white px-4 md:px-10 py-4 flex items-center justify-between border-b border-white/10">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-yellow-400 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Package className="text-black" size={20} />
          </div>
          <span className="text-xl font-extrabold tracking-tight">
            RIYA<span className="text-yellow-400">.</span>
          </span>
        </Link>

        {/* 🔍 Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 mx-10 max-w-xl relative group">
          <input
            type="text"
            placeholder="Search electronics..."
            className="w-full bg-white/10 border border-white/20 px-5 py-2 rounded-full text-white placeholder:text-gray-400 outline-none focus:bg-white focus:text-black transition-all"
          />
          <button className="absolute right-1 top-1 bottom-1 bg-yellow-400 hover:bg-yellow-500 px-5 rounded-full text-black font-bold flex items-center gap-1 transition-colors">
            <Search size={18} />
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="flex items-center gap-1.5 text-sm font-medium hover:text-yellow-400 transition-colors"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          {/* Cart Icon */}
          <Link href="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-all">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-black">
                {cart.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4 md:hidden">
          <Link href="/cart" className="relative p-1">
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
          <button
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* 3. Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-40 transition-transform duration-300 transform md:hidden ${
        menuOpen ? "translate-x-0" : "translate-x-full"
      }`} style={{ top: "100px" }}>
        <div className="flex flex-col p-6 gap-6">
          {/* Mobile Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-xl text-white outline-none"
            />
            <Search className="absolute right-4 top-3.5 text-gray-400" size={20} />
          </div>

          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 text-lg font-medium p-3 hover:bg-white/5 rounded-xl transition-colors"
              >
                <span className="text-yellow-400">{link.icon}</span>
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-auto pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
            © 2024 Riya Electronics
          </div>
        </div>
      </div>
    </header>
  );
}