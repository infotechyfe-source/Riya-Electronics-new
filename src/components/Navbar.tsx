/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useState, useEffect, useRef } from "react";

import {
  Search,
  User,
  ShoppingBag,
  X,
  Menu,
  Heart,
  ChevronDown,
  LogOut,
  Package,
  Sparkles,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import GlobalSearch from "./GlobalSearch";

import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const accountRef = useRef<HTMLDivElement>(null);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const navLinks = [
    { name: "EXPLORE", href: "/products" },
    {
      name: "ELECTRIC STOVE",
      href: "/products?category=electric-stove",
    },
    {
      name: "CEILING AIR FAN",
      href: "/products?category=ceiling-air-fan",
    },
    {
      name: "SHOWER SET",
      href: "/products?category=shower-set",
    },
    {
      name: "HOME MANDIR",
      href: "/products?category=home-mandir",
    },
    {
      name: "FOR KITCHEN",
      href: "/products?category=kitchen",
    },
  ];

  // CLOSE ACCOUNT DROPDOWN
  useEffect(() => {
    const handleClickOutside = (e: any) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target)
      ) {
        setOpenMenu(null);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  // WISHLIST COUNT
  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlist = JSON.parse(
        localStorage.getItem("wishlist") || "[]"
      );

      setWishlistCount(wishlist.length);
    };

    updateWishlistCount();

    window.addEventListener(
      "wishlistUpdated",
      updateWishlistCount
    );

    window.addEventListener(
      "storage",
      updateWishlistCount
    );

    return () => {
      window.removeEventListener(
        "wishlistUpdated",
        updateWishlistCount
      );

      window.removeEventListener(
        "storage",
        updateWishlistCount
      );
    };
  }, []);

  // LOGOUT
  const handleLogout = async () => {
    try {
      await logout();

      toast.success("Logged out successfully");

      setShowLogoutModal(false);
      setOpenMenu(null);

      router.push("/");
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
            ? "bg-black/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
            : "bg-black"
          }`}
      >
        {/* TOP ANNOUNCEMENT */}
        <div className="border-b border-white/10 bg-gradient-to-r from-zinc-900 via-black to-zinc-900">
          <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center justify-center">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-300 flex items-center gap-2">
              <Sparkles size={12} />
              Premium Luxury Electronics & Home Collection
            </p>
          </div>
        </div>

        {/* MAIN NAV */}
        <div className="max-w-[1600px] mx-auto px-4 lg:px-8">
          <div className="h-[84px] flex items-center justify-between">
            {/* LEFT */}
            <div className="flex items-center gap-14">
              {/* LOGO */}
              <Link
                href="/"
                className="relative shrink-0 group"
              >
                <div className="absolute inset-0 bg-white/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500 rounded-full" />

                <Image
                  src="/images/logo.png"
                  alt="Riya Electronics"
                  width={58}
                  height={58}
                  className="relative rounded-3xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* DESKTOP NAVIGATION */}
              <nav className="hidden xl:flex items-center gap-8">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -2 }}
                    className="relative group"
                  >
                    <Link
                      href={link.href}
                      className="text-[11px] font-bold tracking-[0.22em] text-white/90 hover:text-white transition-all duration-300"
                    >
                      {link.name}
                    </Link>

                    <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              {/* SEARCH */}
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                aria-label="search"
                onClick={() => setSearchOpen(true)}
                className="w-11 h-11 rounded-full border text-white border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <Search size={20} strokeWidth={1.8} />
              </motion.button>

              {/* WISHLIST */}
              <Link
                href="/wishlist"
                className="relative w-11 h-11 rounded-full border text-white border-white/40 flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition-all duration-300 group"
              >
                <Heart
                  size={20}
                  strokeWidth={1.8}
                  className="group-hover:scale-110 transition-transform duration-300"
                />

                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-white text-black text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>

              {/* CART */}
              <Link
                href="/cart"
                className="relative w-11 h-11 rounded-full border text-white border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <ShoppingBag
                  size={20}
                  strokeWidth={1.8}
                />

                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-white text-black text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>

              {/* ACCOUNT */}
              <div
                ref={accountRef}
                className="relative"
              >
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="account"
                  onClick={() =>
                    setOpenMenu(
                      openMenu === "account"
                        ? null
                        : "account"
                    )
                  }
                  className="h-11 px-4 rounded-full text-white border border-white/40 flex items-center gap-2 hover:bg-white hover:text-black transition-all duration-300"
                >
                  <User size={18} />

                  <span className="hidden md:block text-xs font-semibold tracking-wider">
                    ACCOUNT
                  </span>

                  <ChevronDown size={15} />
                </motion.button>

                {/* ACCOUNT DROPDOWN */}
                <AnimatePresence>
                  {openMenu === "account" && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                        scale: 0.96,
                      }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-4 w-[290px] rounded-3xl overflow-hidden border border-white/10 bg-[#0c0c0c]/95 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
                    >
                      {/* TOP */}
                      <div className="p-6 border-b border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-2">
                          Riya Electronics
                        </p>

                        <h3 className="text-lg font-semibold text-white">
                          {user
                            ? "Welcome Back"
                            : "Get Your Electronics"}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                          {user
                            ? user.email
                            : "Login to access your account"}
                        </p>
                      </div>

                      {/* MENU */}
                      <div className="p-2">
                        {!user ? (
                          <>
                            <Link
                              href="/login"
                              className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-white hover:text-black transition-all duration-300 text-sm text-gray-200"
                            >
                              LOGIN
                              <span>→</span>
                            </Link>

                           
                          </>
                        ) : (
                          <>
                            <Link
                              href="/account"
                              className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-white hover:text-black transition-all duration-300 text-sm text-gray-200"
                            >
                              <div className="flex items-center gap-3">
                                <User size={16} />
                                MY ACCOUNT
                              </div>

                              <span>→</span>
                            </Link>

                            <Link
                              href="/orders"
                              className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-white hover:text-black transition-all duration-300 text-sm text-gray-200"
                            >
                              <div className="flex items-center gap-3">
                                <Package size={16} />
                                MY ORDERS
                              </div>

                              <span>→</span>
                            </Link>

                            <Link
                              href="/admin/dashboard"
                              className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-white hover:text-black transition-all duration-300 text-sm text-gray-200"
                            >
                              <div className="flex items-center gap-3">
                                <LayoutDashboard size={16} />
                                DASHBOARD
                              </div>

                              <span>→</span>
                            </Link>

                            <button
                              onClick={() =>
                                setShowLogoutModal(true)
                              }
                              className="w-full mt-2 flex items-center justify-between px-4 py-4 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 text-sm"
                            >
                              <div className="flex items-center gap-3">
                                <LogOut size={16} />
                                LOGOUT
                              </div>

                              <span>→</span>
                            </button>
                          </>
                        )}
                      </div>

                      {/* FOOTER */}
                      <div className="px-5 py-4 border-t border-white/10 bg-white/[0.02] flex items-center gap-3 text-xs text-gray-400">
                        <ShieldCheck size={15} />
                        Secure Premium Experience
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MOBILE MENU BUTTON */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                aria-label="menu"
                onClick={() => setMobileMenu(true)}
                className="xl:hidden w-11 h-11 rounded-full border border-white/10 flex items-center justify-center"
              >
                <Menu size={22} />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenu(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 25,
              }}
              className="fixed right-0 top-0 h-full w-[88%] max-w-sm bg-[#050505] z-[100] border-l border-white/10 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-black">
                  MENU
                </h2>

                <button
                  aria-label="close"
                  onClick={() => setMobileMenu(false)}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {navLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center justify-between px-4 py-4 rounded-2xl bg-white/[0.03] hover:bg-white hover:text-black transition-all duration-300 text-sm font-semibold tracking-wide"
                  >
                    {link.name}

                    <span>→</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* PREMIUM LOGOUT MODAL */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-[120]"
            />

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
              }}
              className="fixed inset-0 z-[130] flex items-center justify-center p-4"
            >
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0b]/95 backdrop-blur-2xl shadow-[0_20px_100px_rgba(0,0,0,0.7)] p-8 w-full max-w-md">

                {/* GLOW */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-orange-500/40 blur-3xl rounded-full" />

                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
                    <LogOut
                      size={34}
                      className="text-red-400"
                    />
                  </div>

                  <h2 className="text-3xl font-black text-center mb-3 text-white">
                    Logout?
                  </h2>

                  <p className="text-center text-gray-400 leading-relaxed mb-8">
                    Are you sure you want to logout from your premium shopping experience?
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setShowLogoutModal(false)}
                      className="h-14 rounded-2xl border border-white/10 hover:bg-white hover:text-black transition-all duration-300 font-semibold text-white"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={handleLogout}
                      className="h-14 rounded-2xl bg-red-500 hover:bg-red-600 transition-all duration-300 font-semibold text-white shadow-lg shadow-orange-500/20"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* GLOBAL SEARCH */}
      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}