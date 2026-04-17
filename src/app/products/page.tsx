
"use client";

import { useState, useMemo } from "react";
import ProductCard from "../../components/ProductCard";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";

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

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  // 🔍 Normalized Filter Logic using useMemo for performance
  const filtered = useMemo(() => {
    let result = allProducts.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort]);

  const categories = ["All", "Mobile", "Laptop", "Accessories", "TV"];

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("");
  };

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter">
            Explore Collection
          </h1>
          <p className="text-gray-500">Premium electronics curated for your lifestyle.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* 🔥 Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-bold text-gray-900">
                  <SlidersHorizontal size={18} />
                  <span>Filters</span>
                </div>
                {(category !== "All" || sort !== "" || search !== "") && (
                  <button 
                    onClick={clearFilters}
                    className="text-blue-600 hover:text-blue-700 transition"
                  >
                    <RotateCcw size={16} />
                  </button>
                )}
              </div>

              {/* Category Section */}
              <div className="mb-8">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Category</h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all text-left flex justify-between items-center ${
                        category === c
                          ? "bg-black text-white shadow-lg shadow-black/20"
                          : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {c}
                      {category === c && <X size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Section */}
              <div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Sort By</h3>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm font-bold text-gray-700 focus:ring-2 focus:ring-black outline-none appearance-none"
                >
                  <option value="">Default Posting</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated First</option>
                </select>
              </div>
            </div>

            {/* Promo Card */}
            <div className="hidden lg:block bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white">
              <p className="text-xs font-bold opacity-80 uppercase mb-2">Member Perk</p>
              <h4 className="font-bold text-lg mb-4">Free Shipping on all orders over ₹999</h4>
              <button className="w-full py-2 bg-white text-blue-600 rounded-lg font-bold text-sm">Join Club</button>
            </div>
          </aside>

          {/* 🔥 Main Content */}
          <main className="flex-1">

            {/* Top Search Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <div className="relative w-full md:w-2/3">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by name or brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-black outline-none transition-all"
                />
              </div>

              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-sm font-bold text-gray-900">{filtered.length}</span>
                <span className="text-sm text-gray-500 font-medium">Results found</span>
              </div>
            </div>

            {/* Products Grid */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <div className="bg-gray-50 p-4 rounded-full mb-4">
                  <Search size={32} className="text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No matches found</h3>
                <p className="text-gray-500">Try adjusting your filters or search term.</p>
                <button 
                  onClick={clearFilters}
                  className="mt-6 text-sm font-bold text-blue-600 border-b-2 border-blue-600"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    id={p.id}     
                    image={p.image}
                    name={p.name}
                    price={p.price}
                    brand={p.brand}
                    rating={p.rating}
                    numReviews={p.numReviews}
                    countInStock={p.countInStock}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}