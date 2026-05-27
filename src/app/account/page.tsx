"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ShoppingBag,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const menu = [
    { name: "My Orders", icon: Package, href: "/orders" },
    { name: "Wishlist", icon: Heart, href: "/wishlist" },
    { name: "Addresses", icon: MapPin, href: "/account/addresses" },
    { name: "Settings", icon: Settings, href: "/account/settings" },
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold">You are not logged in</h2>
          <p className="text-gray-500 mt-1">Please login to access account</p>

          <Link
            href="/login"
            className="mt-4 inline-block bg-[#008060] text-white px-5 py-2 rounded-lg"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#ffbf00] rounded-full flex items-center justify-center">
              <User size={24} />
            </div>

            <div>
              <h2 className="font-bold text-lg">
                {user.name || "User"}
              </h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <ShoppingBag size={16} />
              <span>Premium Customer</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Package size={16} />
              <span>Fast Delivery Enabled</span>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2 rounded-lg font-semibold hover:bg-red-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

        {/* RIGHT DASHBOARD */}
        <div className="lg:col-span-2 space-y-6">

          {/* QUICK ACTIONS */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold mb-4">Quick Actions</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

              {menu.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                >
                  <item.icon size={20} />
                  <span className="text-xs font-semibold text-center">
                    {item.name}
                  </span>
                </Link>
              ))}

            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold mb-4">Recent Activity</h3>

            <div className="space-y-3 text-sm text-gray-600">

              <div className="flex justify-between">
                <span>Last Login</span>
                <span>Today</span>
              </div>

              <div className="flex justify-between">
                <span>Orders Placed</span>
                <span>0</span>
              </div>

              <div className="flex justify-between">
                <span>Wishlist Items</span>
                <span>0</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}