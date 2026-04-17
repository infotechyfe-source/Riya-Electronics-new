"use client";

import { useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";

// The consistent data we generated
const allProducts = [
  {
    id: "1",
    name: "iPhone 15",
    brand: "Apple",
    price: 80000,
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop",
    rating: 4.8,
    numReviews: 124,
    countInStock: 10,
    description: "Experience the latest in mobile innovation with the A16 Bionic chip and dynamic island.",
    features: ["Dynamic Island", "A16 Bionic chip", "USB-C Charging"]
  },
  {
    id: "2",
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    price: 60000,
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=1000&auto=format&fit=crop",
    rating: 4.6,
    numReviews: 89,
    countInStock: 5,
    description: "Pro-grade camera and powerful performance for work and play.",
    features: ["Snapdragon 8 Gen 2", "120Hz Refresh Rate", "Nightography Mode"]
  },
  {
    id: "3",
    name: "MacBook Air M2",
    brand: "Apple",
    price: 95000,
    category: "Laptop",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop",
    rating: 4.9,
    numReviews: 210,
    countInStock: 7,
    description: "Supercharged by M2, remarkably thin, and incredibly fast.",
    features: ["M2 Apple Silicon", "Fanless Silent Design", "Liquid Retina Display"]
  },
  {
    id: "4",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    price: 28000,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
    rating: 4.7,
    numReviews: 340,
    countInStock: 15,
    description: "Industry-leading noise cancellation and superior sound quality.",
    features: ["8 Microphones", "Auto NC Optimizer", "30-hour Battery"]
  },
  {
    id: "5",
    name: "LG OLED 4K Smart TV",
    brand: "LG",
    price: 120000,
    category: "TV",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=1000&auto=format&fit=crop",
    rating: 4.5,
    numReviews: 56,
    countInStock: 3,
    description: "Self-lit pixels for perfect black and infinite contrast.",
    features: ["OLED Tech", "α9 Gen5 AI Processor", "Dolby Vision IQ"]
  },
  {
    id: "6",
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    price: 8500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
    rating: 4.9,
    numReviews: 420,
    countInStock: 25,
    description: "An iconic mouse remastered for ultimate precision and comfort.",
    features: ["MagSpeed Scrolling", "Multi-Device Flow", "USB-C Quick Charge"]
  },
];

export default function Home() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Mobile", "Laptop", "TV", "Accessories"];

  const filteredProducts = filter === "All"
    ? allProducts
    : allProducts.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />

      <section className="max-w-7xl mx-auto px-4 py-12 md:px-8">

        {/* Header & Filter Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Featured Products
            </h2>
            <p className="text-gray-500 mt-1">Explored our handpicked selection of top-tier electronics.</p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${filter === cat
                    ? "bg-black text-white shadow-lg shadow-black/20"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-black"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                brand={product.brand}
                image={product.image}
                rating={product.rating}
                countInStock={product.countInStock}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </section>

      {/* ⚡ Quick Feature Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-yellow-400 font-bold text-xl mb-2">Secure Payments</h3>
            <p className="text-gray-400 text-sm">100% protected payment gateway for all transactions.</p>
          </div>
          <div>
            <h3 className="text-yellow-400 font-bold text-xl mb-2">Fast Delivery</h3>
            <p className="text-gray-400 text-sm">Free shipping on orders above ₹999 within 48 hours.</p>
          </div>
          <div>
            <h3 className="text-yellow-400 font-bold text-xl mb-2">Easy Returns</h3>
            <p className="text-gray-400 text-sm">Hassle-free 7-day replacement policy on all electronics.</p>
          </div>
        </div>
      </section>
    </main>
  );
}