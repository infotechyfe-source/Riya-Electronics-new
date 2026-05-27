"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { Trash2, Minus, Plus, ChevronRight, ShieldCheck, Truck, Heart, ShoppingBag, ArrowLeft, BadgePercent, Lock, } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { calculatePricing }
from "@/utils/pricing";
import {
  toggleWishlist,
  isInWishlist,
} from "@/utils/wishlist";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const [mounted, setMounted] = useState(false);
  const [wishlistRefresh, setWishlistRefresh] =
    useState(false);

  useEffect(() => {
    const handleWishlistUpdate = () => {
      setWishlistRefresh((prev) => !prev);
    };

    window.addEventListener(
      "wishlistUpdated",
      handleWishlistUpdate
    );

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        handleWishlistUpdate
      );
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
const {
  deliveryFee,
  savings,
  tax,
  grandTotal,
} = calculatePricing(total);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f5f5f7]">

      {/* TOP SECTION */}
      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5">

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between mt-4 gap-4">

            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-black">
                Shopping Cart
              </h1>

              <p className="text-gray-500 mt-2 text-sm">
                {totalItems} item{totalItems !== 1 && "s"} in your cart
              </p>
            </div>

            {/* TRUST BADGES */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white border rounded-full px-4 py-2 text-xs font-medium shadow-sm">
                <ShieldCheck size={15} />
                Secure Checkout
              </div>

              <div className="flex items-center gap-2 bg-white border rounded-full px-4 py-2 text-xs font-medium shadow-sm">
                <Truck size={15} />
                Fast Delivery
              </div>

              <div className="flex items-center gap-2 bg-white border rounded-full px-4 py-2 text-xs font-medium shadow-sm">
                <BadgePercent size={15} />
                Premium Deals
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div className="max-w-4xl mx-auto px-4 py-20">

          <div className="bg-white rounded-[32px] border border-gray-100 shadow-xl p-10 md:p-20 text-center">

            <div className="w-28 h-28 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
              <ShoppingBag size={50} className="text-gray-400" />
            </div>

            <h2 className="text-3xl font-black mt-8 text-black">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
              Looks like you haven&apos;t added anything yet.
              Discover premium products crafted for your home.
            </p>

            <Link href="/products">
              <Button className="mt-8 h-14 px-10 rounded-full bg-black hover:bg-gray-900 text-white text-sm font-semibold tracking-wide">
                Explore Products
              </Button>
            </Link>

          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">

          <div className="grid lg:grid-cols-12 gap-8 items-start">

            {/* LEFT SIDE */}
            <div className="lg:col-span-8 space-y-5">

              {/* SHIPPING BANNER */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-black to-gray-900 p-6 text-white">

                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">
                      Premium Delivery
                    </p>

                    <h3 className="text-2xl font-bold">
                      Free shipping on premium orders
                    </h3>

                    <p className="text-gray-300 text-sm mt-2">
                      Estimated delivery within 2-4 business days
                    </p>
                  </div>

                  <div className="bg-white text-black px-5 py-3 rounded-2xl text-sm font-bold w-fit">
                    Fast & Secure
                  </div>

                </div>
              </div>

              {/* CART ITEMS */}
              <div className="space-y-5">

                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="bg-white rounded-[30px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >

                    <div className="p-5 md:p-7">

                      <div className="flex flex-col md:flex-row gap-6">

                        {/* IMAGE */}
                        <div className="relative w-full md:w-44 h-52 md:h-44 rounded-3xl overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 border border-gray-100 flex-shrink-0">

                          <Image
                            src={item.image || "/placeholder.png"}
                            alt={item.name}
                            fill
                            className="object-contain p-4 hover:scale-105 transition duration-500"
                          />

                        </div>

                        {/* CONTENT */}
                        <div className="flex-1 flex flex-col">

                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                            <div className="max-w-xl">

                              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-3">
                                Premium Collection
                              </p>

                              <h2 className="text-lg md:text-xl font-bold text-black leading-snug">
                                {item.name}
                              </h2>

                              <div className="flex flex-wrap gap-2 mt-4">

                                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium">
                                  Fast Delivery
                                </span>

                                <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium">
                                  In Stock
                                </span>

                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                                  Premium Quality
                                </span>

                              </div>

                            </div>

                            {/* PRICE */}
                            <div className="text-left md:text-right">

                              <p className="text-3xl font-black text-black">
                                ₹
                                {(
                                  item.price * item.quantity
                                ).toLocaleString("en-IN")}
                              </p>

                              <p className="text-sm line-through text-gray-400 mt-1">
                                ₹
                                {(
                                  item.price *
                                  1.3 *
                                  item.quantity
                                ).toLocaleString("en-IN")}
                              </p>

                              <p className="text-green-600 text-sm font-semibold mt-2">
                                You save ₹
                                {(
                                  item.price *
                                  0.3 *
                                  item.quantity
                                ).toLocaleString("en-IN")}
                              </p>

                            </div>

                          </div>

                          {/* BOTTOM ACTIONS */}
                          <div className="mt-auto pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                            {/* ACTIONS */}
                            <div className="flex flex-wrap items-center gap-3">

                              <button
                                onClick={() =>
                                  toggleWishlist({
                                    id: item.id,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                  })
                                }
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition border
    ${isInWishlist(item.id)
                                    ? "bg-red-50 border-red-300 text-red-500"
                                    : "border-gray-200 hover:border-black"
                                  }
  `}
                              >
                                <Heart
                                  size={15}
                                  fill={
                                    isInWishlist(item.id)
                                      ? "currentColor"
                                      : "none"
                                  }
                                />

                                {isInWishlist(item.id)
                                  ? "Saved"
                                  : "Save"}
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="flex items-center gap-2 border border-red-200 text-red-500 hover:bg-red-50 px-4 py-2 rounded-full text-sm transition"
                              >
                                <Trash2 size={15} />
                                Remove
                              </button>

                            </div>

                            {/* QUANTITY */}
                            <div className="flex items-center gap-4">

                              <span className="text-sm font-medium text-gray-500">
                                Quantity
                              </span>

                              <div className="flex items-center bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">

                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, "dec")
                                  }
                                  className="w-12 h-12 flex items-center justify-center hover:bg-white transition"
                                >
                                  <Minus size={16} />
                                </button>

                                <span className="w-14 text-center text-sm font-bold">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, "inc")
                                  }
                                  className="w-12 h-12 flex items-center justify-center hover:bg-white transition"
                                >
                                  <Plus size={16} />
                                </button>

                              </div>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>
                ))}

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:col-span-4">

              <div className="sticky top-24">

                <div className="bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden">

                  {/* TOP */}
                  <div className="bg-black text-white p-7">

                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">
                      Order Summary
                    </p>

                    <h3 className="text-3xl font-black">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      Inclusive of all taxes
                    </p>

                  </div>

                  {/* BODY */}
                  <div className="p-7">

                    {/* COUPON */}
                    <div className="mb-6">

                      <label className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold">
                        Promo Code
                      </label>

                      <div className="mt-3 flex gap-2">

                        <input
                          type="text"
                          placeholder="Enter coupon"
                          className="flex-1 h-12 rounded-2xl border border-gray-200 px-4 text-sm outline-none focus:border-black transition"
                        />

                        <button className="h-12 px-5 rounded-2xl bg-black text-white text-sm font-semibold hover:bg-gray-900 transition">
                          Apply
                        </button>

                      </div>
                    </div>

                    {/* SUMMARY */}
                    <div className="space-y-4 border-t border-b py-6">

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Subtotal
                        </span>

                        <span className="font-semibold">
                          ₹{total.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Delivery
                        </span>

                        <span className="font-semibold">
                          ₹{deliveryFee.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Taxes
                        </span>

                        <span className="font-semibold">
                          ₹{tax.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Savings
                        </span>

                        <span className="font-semibold text-green-600">
                          -₹{savings.toLocaleString("en-IN")}
                        </span>
                      </div>

                    </div>

                    {/* TOTAL */}
                    <div className="flex justify-between items-center py-6">

                      <div>
                        <p className="text-sm text-gray-500">
                          Grand Total
                        </p>

                        <p className="text-3xl font-black">
                          ₹{grandTotal.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                        <Lock size={22} />
                      </div>

                    </div>

                    {/* CHECKOUT BUTTON */}
                    <Link href="/checkout">

                      <Button className="w-full h-14 rounded-2xl bg-black hover:bg-gray-900 text-white text-sm font-semibold tracking-wide">
                        Secure Checkout
                        <ChevronRight size={18} className="ml-2" />
                      </Button>

                    </Link>

                    {/* PAYMENT */}
                    <div className="mt-8">

                      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-4">
                        Secure Payments
                      </p>

                      <div className="flex items-center gap-3 flex-wrap">

                        {["VISA", "UPI", "M/C", "PayPal"].map(
                          (item) => (
                            <div
                              key={item}
                              className="h-10 px-4 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-xs font-bold"
                            >
                              {item}
                            </div>
                          )
                        )}

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}