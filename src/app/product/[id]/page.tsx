
"use client";

import Image from "next/image";
import { use } from "react";
import { useCart } from "../../../context/CartContext";
import { useState } from "react";
import { Star, ShoppingCart, ShieldCheck, RefreshCcw, Truck, ChevronRight, AlertTriangle } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

const products = [
  {
    id: "1",
    name: "iPhone 15",
    brand: "Apple",
    price: 80000,
    category: "Mobile",
    description: "The latest iPhone featuring the innovative Dynamic Island, a 48MP Main camera, and a durable color-infused glass design.",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.8,
    numReviews: 1240,
    countInStock: 12,
    features: ["Dynamic Island", "A16 Bionic chip", "USB-C Charging"]
  },
  {
    id: "2",
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    price: 60000,
    category: "Mobile",
    description: "A powerful Android flagship with an optimized processor for gaming and a pro-grade camera for stunning night photography.",
    images: [
      "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.6,
    numReviews: 890,
    countInStock: 5,
    features: ["Snapdragon 8 Gen 2", "120Hz Refresh Rate", "Nightography Mode"]
  },
  {
    id: "3",
    name: "MacBook Air M2",
    brand: "Apple",
    price: 95000,
    category: "Laptop",
    description: "Strikingly thin and fast, the MacBook Air features the M2 chip, a stunning Liquid Retina display, and 18 hours of battery life.",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.9,
    numReviews: 2100,
    countInStock: 8,
    features: ["M2 Apple Silicon", "Fanless Silent Design", "Liquid Retina Display"]
  },
  {
    id: "4",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    price: 28000,
    category: "Accessories",
    description: "Industry-leading noise cancellation and magnificent sound quality for an immersive listening experience.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.7,
    numReviews: 340,
    countInStock: 15,
    features: ["8 Microphones", "Auto NC Optimizer", "30-hour Battery"]
  },
  {
    id: "5",
    name: "LG OLED 4K TV",
    brand: "LG",
    price: 120000,
    category: "TV",
    description: "Experience infinite contrast and perfect blacks with self-lit pixels for a truly cinematic home theater experience.",
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.5,
    numReviews: 156,
    countInStock: 3,
    features: ["OLED Tech", "α9 Gen5 AI Processor", "Dolby Vision IQ"]
  },
  {
    id: "6",
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    price: 8500,
    category: "Accessories",
    description: "An iconic mouse remastered. Use it on any surface—even glass—with the 8K DPI sensor and quiet clicks.",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop"
    ],
    rating: 4.9,
    numReviews: 420,
    countInStock: 20,
    features: ["MagSpeed Scrolling", "Multi-Device Flow", "USB-C Quick Charge"]
  }
];

export default function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  const { id } = use(params);
  const product = products.find((p) => p.id === id);

  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  );

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <Link href="/" className="text-blue-600 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.countInStock > 0) {
      // Mapping images[0] to image for the cart context if necessary
      addToCart({ ...product, image: product.images[0] });
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">

        {/* 1. Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-tighter text-gray-400 mb-8">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/products" className="hover:text-black transition-colors">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-black truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">

          {/* 2. Left Side: Image Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-square bg-[#f9f9f9] rounded-[2rem] overflow-hidden border border-gray-50 group">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {product.countInStock === 0 && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-red-600 text-white px-6 py-2 rounded-full font-black uppercase tracking-widest shadow-xl">Out of Stock</span>
                </div>
              )}
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-24 h-24 flex-shrink-0 bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 border-2 ${selectedImage === i ? "border-black ring-4 ring-gray-100" : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                >
                  <Image src={img} alt="preview" fill className="object-contain p-3" />
                </button>
              ))}
            </div>
          </div>

          {/* 3. Right Side: Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-blue-600 text-xs font-black uppercase tracking-[0.2em]">{product.brand}</span>
                {product.countInStock < 5 && product.countInStock > 0 && (
                  <span className="flex items-center gap-1 text-orange-600 text-[10px] font-bold uppercase bg-orange-50 px-2 py-1 rounded">
                    <AlertTriangle size={12} /> Only {product.countInStock} Left
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Rating & Social Proof */}
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-1.5">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                      className={i < Math.floor(product.rating) ? "" : "text-gray-200"}
                    />
                  ))}
                </div>
                <span className="text-sm font-black text-gray-900">{product.rating}</span>
              </div>
              <div className="h-4 w-[1px] bg-gray-200" />
              <span className="text-gray-500 text-sm font-medium">{product.numReviews.toLocaleString('en-IN')} Reviews</span>
            </div>

            {/* Price Section */}
            <div className="mb-10">
              <div className="flex items-center gap-4">
                <span className="text-5xl font-black text-gray-900 tracking-tighter">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <div className="flex flex-col">
                  <span className="text-lg text-gray-400 line-through decoration-red-500/30">
                    ₹{(product.price + 5000).toLocaleString('en-IN')}
                  </span>
                  <span className="text-green-600 text-xs font-bold uppercase">Save 20% Today</span>
                </div>
              </div>
            </div>

            {/* Features / Bullet Points */}
            <div className="space-y-4 mb-10">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">Key Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {product.features?.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-700 font-medium text-sm">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                disabled={product.countInStock === 0}
                onClick={handleAddToCart}
                className={`flex-[2] flex items-center justify-center gap-3 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 ${product.countInStock === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : isAdded
                      ? "bg-green-600 text-white shadow-xl shadow-green-100"
                      : "bg-black text-white hover:bg-gray-800 shadow-xl shadow-gray-200"
                  }`}
              >
                <ShoppingCart size={20} />
                {product.countInStock === 0 ? "Out of Stock" : isAdded ? "Added to Cart" : "Add to Cart"}
              </button>

              <button
                disabled={product.countInStock === 0}
                className="flex-1 bg-yellow-400 text-black py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-yellow-500 transition-all active:scale-95 disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 py-8 border-t border-gray-100">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="bg-gray-50 p-3 rounded-full text-gray-900"><Truck size={22} /></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Express Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="bg-gray-50 p-3 rounded-full text-gray-900"><RefreshCcw size={22} /></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">7 Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="bg-gray-50 p-3 rounded-full text-gray-900"><ShieldCheck size={22} /></div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">1 Year Brand Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Related Products Section */}
        <div className="mt-32 pt-20 border-t border-gray-100">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter">Complete the Setup</h2>
              <p className="text-gray-500 mt-2 font-medium">Other premium products in {product.category}</p>
            </div>
            <Link href="/products" className="text-sm font-black border-b-2 border-black pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
              View All
            </Link>
          </div>

          {relatedProducts.length === 0 ? (
            <div className="py-20 text-center bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-bold uppercase tracking-widest">More products coming soon</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.slice(0, 4).map((item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.images[0]}
                  brand={item.brand}
                  rating={item.rating}
                  numReviews={item.numReviews}
                  countInStock={item.countInStock}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}