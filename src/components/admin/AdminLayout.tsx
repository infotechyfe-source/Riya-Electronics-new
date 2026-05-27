"use client";

import { useState } from "react";
import { LayoutDashboard, Package, Users, ShoppingBag, Menu, Search, Bell, User, ChevronRight, Settings, LogOut, HelpCircle, ImageIcon, BadgePercent, Clapperboard } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // Added useRouter
import { useAuth } from "@/context/AuthContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [showHelp, setShowHelp] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();

      // safer redirect
      router.replace("/login");

    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const nav = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
    { name: "Products", icon: Package, href: "/admin/products" },
    { name: "Orders", icon: ShoppingBag, href: "/admin/orders" },
    { name: "Hero Banners", icon: ImageIcon, href: "/admin/hero" },
    { name: "Watch & Buy", icon: Clapperboard, href: "/admin/video", },
    { name: "Users", icon: Users, href: "/admin/users" },
    { name: "Offers", icon: BadgePercent, href: "/admin/offers", },
    { name: "Reviews", icon: Settings, href: "/admin/reviews" },
  ];

  return (
    <div className="flex min-h-screen bg-[#F4F7F6]"> {/* Soft Sellzy-style gray-green bg */}

      {/*  SIDEBAR */}
      <aside
        className={`${open ? "w-72" : "w-20"
          } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col z-50`}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-3 px-6 py-8">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
          >
            <Menu size={20} />
          </button>

          {open && (
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-gray-800 leading-tight">
                RIYA <span className="text-[#008060]">Admin</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Management</p>
            </div>
          )}
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 px-4 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between group px-4 py-3 rounded-xl transition-all duration-200 ${active
                  ? "bg-[#E6F2EF] text-[#008060]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#008060]"
                  }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon size={20} className={active ? "text-[#008060]" : "group-hover:text-[#008060]"} />
                  {open && <span className="text-[15px] font-semibold">{item.name}</span>}
                </div>
                {open && active && <ChevronRight size={14} />}
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut size={20} />
            {open && <span className="text-[15px] font-semibold">Logout</span>}
          </button>
        </div>
      </aside>

      {/*  MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 px-8 py-4 flex items-center justify-between z-40">
          <div className="flex items-center gap-4">


            {/* Search Box */}
            <div className="hidden md:flex items-center bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-full w-96 focus-within:border-[#008060] transition-all">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search analytics, orders..."
                className="bg-transparent outline-none ml-3 text-sm w-full text-gray-700"
              />
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2.5 text-gray-500 hover:bg-gray-50 hover:text-[#008060] rounded-full transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>

            <button
              onClick={() => setShowHelp(true)}
              className="p-2.5 text-gray-500 hover:bg-gray-50 rounded-full transition-all"
            >
              <HelpCircle size={20} />
            </button>

            <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

            {/* Profile Pill */}
            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-bold text-gray-800">Admin User</span>
                <span className="text-[11px] text-[#008060] font-medium bg-[#E6F2EF] px-2 rounded-full">Super Admin</span>
              </div>
              <div className="bg-[#FFBF00] p-2 rounded-xl shadow-md">
                <User size={20} className="text-black" />
              </div>
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <main className="p-8 max-w-[1600px] mx-auto w-full">

          {children}
        </main>

        {showHelp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

            <div className="bg-white w-full max-w-3xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

              {/* HEADER */}
              <div className="bg-gradient-to-r from-black to-gray-900 text-white px-8 py-6 flex items-center justify-between">

                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60 font-bold">
                    Admin Documentation
                  </p>

                  <h2 className="text-3xl font-black mt-2">
                    Admin Help Center
                  </h2>

                  <p className="text-sm text-white/70 mt-1">
                    Learn how to manage orders, products, payments and customers.
                  </p>
                </div>

                <button
                  onClick={() => setShowHelp(false)}
                  className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all text-xl"
                >
                  ✕
                </button>
              </div>

              {/* CONTENT */}
              <div className="max-h-[75vh] overflow-y-auto p-8 space-y-8">

                {/* DASHBOARD */}
                <div className="border border-gray-200 rounded-3xl p-6">

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center font-black">
                      1
                    </div>

                    <div>
                      <h3 className="text-xl font-black">
                        Dashboard Overview
                      </h3>

                      <p className="text-sm text-gray-500">
                        Monitor store activity and analytics
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-600 leading-7">
                    <li>
                      • View total orders, revenue, pending orders and delivered orders.
                    </li>

                    <li>
                      • Use quick stats cards to monitor daily performance.
                    </li>

                    <li>
                      • Recent activity section shows latest customer actions.
                    </li>

                    <li>
                      • Dashboard auto updates when new orders are placed.
                    </li>
                  </ul>
                </div>

                {/* ORDERS */}
                <div className="border border-gray-200 rounded-3xl p-6">

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black">
                      2
                    </div>

                    <div>
                      <h3 className="text-xl font-black">
                        Orders Management
                      </h3>

                      <p className="text-sm text-gray-500">
                        Handle customer orders and delivery
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-600 leading-7">

                    <li>
                      • Change order status using dropdown:
                      Pending → Processing → Shipped → Delivered.
                    </li>

                    <li>
                      • Assign delivery partner name and phone number.
                    </li>

                    <li>
                      • View complete customer address and ordered items.
                    </li>

                    <li>
                      • COD orders require 50% advance payment before verification.
                    </li>

                    <li>
                      • Remaining balance is collected after delivery completion.
                    </li>

                    <li>
                      • Use search bar to find orders by ID or customer name.
                    </li>

                    <li>
                      • Delete button permanently removes an order from database.
                    </li>
                  </ul>
                </div>

                {/* PRODUCTS */}
                <div className="border border-gray-200 rounded-3xl p-6">

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-green-600 text-white flex items-center justify-center font-black">
                      3
                    </div>

                    <div>
                      <h3 className="text-xl font-black">
                        Product Management
                      </h3>

                      <p className="text-sm text-gray-500">
                        Add and manage products
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-600 leading-7">

                    <li>
                      • Add product title, images, price, stock and category.
                    </li>

                    <li>
                      • Upload high-quality product images for better conversions.
                    </li>

                    <li>
                      • Keep stock updated to avoid fake orders.
                    </li>

                    <li>
                      • Featured products appear on homepage automatically.
                    </li>

                    <li>
                      • Products can be edited or deleted anytime.
                    </li>
                  </ul>
                </div>

                {/* PAYMENTS */}
                <div className="border border-gray-200 rounded-3xl p-6">

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black">
                      4
                    </div>

                    <div>
                      <h3 className="text-xl font-black">
                        Payments & Verification
                      </h3>

                      <p className="text-sm text-gray-500">
                        Manage prepaid and COD payments
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-600 leading-7">

                    <li>
                      • Prepaid orders are marked as fully paid automatically.
                    </li>

                    <li>
                      • COD orders save advance payment and remaining due amount.
                    </li>

                    <li>
                      • Verify payment screenshots before processing COD orders.
                    </li>

                    <li>
                      • Payment status examples:
                      pending, partially_paid, paid.
                    </li>

                    <li>
                      • Show Pay Button can be enabled for pending balances.
                    </li>
                  </ul>
                </div>

                {/* FAQ */}
                <div className="border border-gray-200 rounded-3xl p-6">

                  <h3 className="text-2xl font-black mb-6">
                    Frequently Asked Questions
                  </h3>

                  <div className="space-y-5">

                    <div className="bg-gray-50 rounded-2xl p-5">
                      <h4 className="font-black text-black">
                        Why is an order not visible?
                      </h4>

                      <p className="text-sm text-gray-600 mt-2 leading-6">
                        Check if the order exists in Supabase database and verify RLS policies are disabled or configured correctly.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-5">
                      <h4 className="font-black text-black">
                        Why is payment status showing pending?
                      </h4>

                      <p className="text-sm text-gray-600 mt-2 leading-6">
                        COD orders stay partially paid until remaining balance is collected after delivery.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-5">
                      <h4 className="font-black text-black">
                        Can orders be edited later?
                      </h4>

                      <p className="text-sm text-gray-600 mt-2 leading-6">
                        Yes. Admin can update order status, payment status, delivery details and customer information anytime.
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-5">
                      <h4 className="font-black text-black">
                        Why are images not loading?
                      </h4>

                      <p className="text-sm text-gray-600 mt-2 leading-6">
                        Ensure image URLs are valid and allowed inside next.config.js domains configuration.
                      </p>
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="bg-black rounded-3xl p-6 text-white">

                  <h3 className="text-xl font-black">
                    Admin Best Practices
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4 mt-5 text-sm text-white/80">

                    <div className="bg-white/5 rounded-2xl p-4">
                      • Always verify customer phone number before shipping expensive orders.
                    </div>

                    <div className="bg-white/5 rounded-2xl p-4">
                      • Update order statuses regularly to improve customer trust.
                    </div>

                    <div className="bg-white/5 rounded-2xl p-4">
                      • Keep product stock accurate to avoid cancellations.
                    </div>

                    <div className="bg-white/5 rounded-2xl p-4">
                      • Regularly backup your Supabase database.
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>
        )}
      </div>
    </div>
  );
}