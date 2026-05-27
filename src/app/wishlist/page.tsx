"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
} from "lucide-react";

import { useCart } from "@/context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  image?: string;
};

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { addToCart } = useCart();

  // Load Wishlist
  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    setWishlist(stored);
  }, []);

  // Remove Item
  const removeItem = (id: string) => {
    const updated = wishlist.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );

    setWishlist(updated);

    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  // Move To Cart
  const moveToCart = (item: Product) => {
    addToCart(item);

    removeItem(item.id);
  };

  // Clear Wishlist
  const clearWishlist = () => {
    localStorage.removeItem("wishlist");

    setWishlist([]);

    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7]">

      {/* HERO */}
      <div className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-8 ">

          <div className="flex flex-col md:flex-row md:items-end md:justify-center gap-6">

            <div>
             
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight flex justify-center items-center gap-4">
                Wishlist
                <Heart
                  size={42}
                  className="text-rose-500 fill-red-500"
                />
              </h1>

              <p className="mt-4 text-gray-300 max-w-xl">
                Your handpicked premium products saved
                for later shopping.
              </p>
            </div>

            {wishlist.length > 0 && (
              <button
                onClick={clearWishlist}
                className="border border-white/20 hover:border-red-500 hover:bg-red-500 text-white px-6 py-3 rounded-2xl transition-all duration-300 backdrop-blur-md"
              >
                Clear Wishlist
              </button>
            )}
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

        {/* TOP BAR */}
        {wishlist.length > 0 && (
          <div className="flex items-center justify-between mb-8">

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Saved Products
              </h2>

              <p className="text-gray-500 mt-1">
                {wishlist.length} items saved in your
                wishlist
              </p>
            </div>

            <Link
              href="/products"
              className="hidden md:flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all"
            >
              Continue Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* EMPTY */}
        {wishlist.length === 0 ? (
          <div className=" rounded-[32px] shadow-sm border border-gray-100 py-8 px-6 flex flex-col items-center text-center">

            <div className="w-28 h-28 rounded-full bg-pink-50 flex items-center justify-center mb-8">
              <Heart
                size={50}
                className="text-red-500"
              />
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-3 max-w-md">
              Save products you love and revisit them
              anytime for a seamless premium shopping
              experience.
            </p>

            <Link
              href="/products"
              className="mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gray-900 transition-all duration-300 shadow-lg"
            >
              Explore Products
            </Link>
          </div>
        ) : (

          /* GRID */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">

            {wishlist.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-[28px] overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 flex flex-col"
              >

                {/* IMAGE */}
                <Link href={`/product/${item.id}`}>
                  <div className="relative h-52 md:h-64 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">

                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}

                    {/* Floating Remove */}
                    <button
                      aria-label="trash"
                      onClick={(e) => {
                        e.preventDefault();

                        removeItem(item.id);
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </Link>

                {/* CONTENT */}
                <div className="p-5 flex flex-col flex-grow">

                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-2">
                    Premium Selection
                  </p>

                  <h3 className="text-[15px] md:text-base font-semibold text-gray-900 line-clamp-2 min-h-[48px]">
                    {item.name}
                  </h3>

                  <div className="mt-4 flex items-end gap-2">
                    <span className="text-2xl font-bold text-black">
                      ₹
                      {item.price.toLocaleString(
                        "en-IN"
                      )}
                    </span>

                    <span className="text-sm text-gray-400 line-through mb-1">
                      ₹
                      {Math.round(
                        item.price * 1.25
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-auto pt-5 flex flex-col gap-3">

                    <button
                      onClick={() =>
                        moveToCart(item)
                      }
                      className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <ShoppingCart size={16} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() =>
                        removeItem(item.id)
                      }
                      className="w-full border border-gray-200 hover:border-red-500 hover:bg-red-50 text-gray-700 hover:text-red-500 py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-300"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}