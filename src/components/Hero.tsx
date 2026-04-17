"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-8 md:pt-12 lg:pb-24">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              <span>New Season Essentials</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[0.9] mb-6 italic uppercase">
              Future Tech <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Right Now.
              </span>
            </h1>
            
            <p className="text-lg text-gray-500 max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0 font-medium">
              Upgrade your lifestyle with our curated collection of industry-leading electronics. 
              Precision-engineered, performance-tested, and ready for you.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link 
                href="/products" 
                className="group flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200"
              >
                Shop Collection
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <div className="flex items-center gap-4 px-4 py-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <Image 
                        src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                        alt="user" 
                        width={32} 
                        height={32} 
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs font-bold text-gray-400">
                  <span className="text-black">10k+</span> Happy Users
                </p>
              </div>
            </div>

            {/* Micro Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 opacity-40 grayscale">
              <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                <ShieldCheck size={16} /> 2-Year Warranty
              </div>
              <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                <Zap size={16} /> Next Day Delivery
              </div>
            </div>
          </div>

          {/* Right Content: Featured Image */}
          <div className="flex-1 relative w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-[3rem] p-12 overflow-hidden border border-white shadow-2xl">
              {/* Floating Badge */}
              <div className="absolute top-8 right-8 bg-white p-4 rounded-2xl shadow-xl z-20 animate-bounce transition-all duration-1000">
                <p className="text-[10px] font-black text-blue-600 uppercase">Flash Deal</p>
                <p className="text-xl font-black text-gray-900">30% OFF</p>
              </div>

              <Image 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop" 
                alt="Featured Product"
                fill
                className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>
            
            {/* Background blur behind image */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  );
}