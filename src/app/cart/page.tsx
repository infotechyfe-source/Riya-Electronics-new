"use client";

import { useCart } from "../../context/CartContext";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();
  const [mounted, setMounted] = useState(false);

  // Fix for Hydration Mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-black text-white p-3 rounded-2xl">
            <ShoppingBag size={28} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter">
              Checkout
            </h1>
            <p className="text-gray-500 font-medium">
              {cart.length} Items in your bag
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-20 text-center border border-gray-100 shadow-sm">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is feeling light</h2>
            <p className="text-gray-500 mb-8">Add some cutting-edge tech to get started.</p>
            <Link 
              href="/products" 
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-800 transition-all"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* 🛒 Left Side: Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="group bg-white flex flex-col sm:flex-row items-center justify-between p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-6 w-full">
                    <div className="relative w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-50">
                      <Image
                        src={item.image || "/placeholder.png"}
                        alt={item.name}
                        fill
                        className="object-contain p-3 group-hover:scale-110 transition-transform"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-gray-900 leading-tight">
                        {item.name}
                      </h2>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-1">
                        Premium Quality
                      </p>
                      <p className="text-xl font-black text-gray-900 mt-2">
                        ₹{item.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                    {/* Optional: Quantity Selector UI */}
                    <div className="flex items-center bg-gray-50 rounded-xl px-2 py-1">
                      <button className="p-1 hover:text-blue-600"><Minus size={16}/></button>
                      <span className="px-4 font-bold text-sm">1</span>
                      <button className="p-1 hover:text-blue-600"><Plus size={16}/></button>
                    </div>

                    <button
                      onClick={() => removeFromCart(index)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      title="Remove Item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 💰 Right Side: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm sticky top-24">
                <h3 className="text-lg font-black uppercase tracking-tighter mb-6 text-gray-900">
                  Order Summary
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span className="text-gray-900">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Shipping</span>
                    <span className="text-green-600 font-bold uppercase text-xs">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Estimated Tax</span>
                    <span className="text-gray-900">₹{(total * 0.18).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="h-[1px] bg-gray-100 my-4" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-xl font-black uppercase italic tracking-tighter">Total</span>
                    <span className="text-3xl font-black text-gray-900">
                      ₹{(total + total * 0.18).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-3 bg-black text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200 mb-4">
                  Proceed to Payment
                  <ArrowRight size={20} />
                </button>
                
                <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
                  Secure Encrypted Transactions
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}