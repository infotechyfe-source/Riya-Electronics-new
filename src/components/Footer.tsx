"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-white mt-16">

            {/* 🔥 Top Section */}
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Logo / About */}
                <div>
                    <h2 className="text-xl font-bold mb-4">Riya Electronics</h2>
                    <p className="text-gray-400 text-sm">
                        Your one-stop shop for latest electronics, gadgets and accessories
                        at the best prices.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/products">Products</Link></li>
                        <li><Link href="/cart">Cart</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Customer */}
                <div>
                    <h3 className="font-semibold mb-3">Customer Service</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>Help Center</li>
                        <li>Returns</li>
                        <li>Shipping</li>
                        <li>FAQs</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="font-semibold mb-3">Stay Updated</h3>
                    <p className="text-gray-400 text-sm mb-3">
                        Subscribe for latest offers
                    </p>

                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter email"
                            className="px-3 py-2 w-full text-black rounded-l-md outline-none"
                        />
                        <button className="bg-blue-600 px-4 rounded-r-md">
                            <Mail size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* 🔥 Bottom Section */}
            <div className="border-t border-gray-700 px-6 py-4 flex flex-col md:flex-row justify-between items-center">

                <p className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} Riya Electronics. All rights reserved.
                </p>

                {/* Social Icons */}
                <div className="flex gap-4 mt-3 md:mt-0">
                    <Mail className="cursor-pointer hover:text-blue-400" />
                    <Phone className="cursor-pointer hover:text-green-400" />
                    <MapPin className="cursor-pointer hover:text-red-400" />
                </div>
            </div>
        </footer>
    );
}