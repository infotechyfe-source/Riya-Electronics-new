"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState, useEffect, useRef } from "react";

import {
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

import {
  isInWishlist,
  toggleWishlist,
} from "../utils/wishlist";

import { flyToCart } from "../utils/flyToCart";

type Props = {
  id: string;
  name: string;
  price: number;
  image?: string | null;
  brand?: string;
  category?: string;
  features?: string[];
  badge?: string;
  
  rating?: number;
};

export default function ProductCard({
  id,
  name,
  price,
  image,
  brand,
  features = [],
  badge,
  rating = 4.5,
}: Props) {
  const { addToCart } = useCart();

  const [added, setAdded] =
    useState(false);

  const [liked, setLiked] =
    useState(false);

  const imgRef =
    useRef<HTMLImageElement | null>(
      null
    );

  useEffect(() => {
    setLiked(isInWishlist(id));
  }, [id]);

  /* =========================
     IMAGE
  ========================= */

  const getImage = (
    img:
      | string
      | null
      | undefined
  ) => {
    if (!img)
      return "/images/fallback.png";

    const cleaned =
      img.replace(/^"+|"+$/g, "");

    return cleaned.startsWith("/") ||
      cleaned.startsWith("http")
      ? cleaned
      : "/images/fallback.png";
  };

  const safeImage =
    getImage(image);

  /* =========================
     PRICE
  ========================= */

  const originalPrice =
    Math.round(price * 1.25);

  const discount =
    Math.round(
      ((originalPrice - price) /
        originalPrice) *
      100
    );

  /* =========================
     ADD TO CART
  ========================= */

  const handleAdd = (
    e: React.MouseEvent
  ) => {
    e.preventDefault();

    if (imgRef.current) {
      flyToCart(imgRef.current);
    }

    addToCart({
      id,
      name,
      price,
      image: safeImage,
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  /* =========================
     WISHLIST
  ========================= */

  const handleLike = (
    e: React.MouseEvent
  ) => {
    e.preventDefault();

    const newState =
      toggleWishlist({
        id,
        name,
        price,
        image: safeImage,
      });

    setLiked(newState);

    window.dispatchEvent(
      new Event("wishlistUpdated")
    );
  };

  return (
    <Link
      href={`/product/${id}`}
      className="block h-full"
    >
      <div className="group bg-white rounded-xl sm:rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">

        {/* IMAGE */}
        <div className="relative bg-[#f8f8f8] aspect-[1/1] overflow-hidden">

          {/* BADGE */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 flex gap-1.5">

            {badge && (
              <span className="bg-black text-white text-[9px] sm:text-[10px] px-2 py-1 rounded-full font-semibold">
                {badge}
              </span>
            )}

            <span className="bg-green-600 text-white text-[9px] sm:text-[10px] px-2 py-1 rounded-full font-semibold">
              {discount}% OFF
            </span>
          </div>

          {/* WISHLIST */}
          <button
            onClick={handleLike}
            className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-sm flex items-center justify-center hover:scale-110 transition"
          >
            <Heart
              size={16}
              className={
                liked
                  ? "text-red-500 fill-red-500"
                  : "text-gray-500"
              }
            />
          </button>

          {/* IMAGE */}
          <Image
            ref={imgRef}
            src={safeImage}
            alt={name}
            fill
            className="object-contain p-2 sm:p-3 group-hover:scale-105 transition duration-500"
          />
        </div>

        {/* CONTENT */}
        <div className="p-3 sm:p-4 flex flex-col flex-grow">


          {/* TITLE */}
          <h3 className="text-[13px] sm:text-[15px] font-semibold text-gray-900 leading-snug mt-1 line-clamp-2 min-h-[36px] sm:min-h-[42px]">
            {name}
          </h3>

          {/* BRAND */}
          <p className="text-[11px] sm:text-sm text-gray-500 mt-1">
            {brand ||
              "Premium Brand"}
          </p>

          {/* RATING */}
          <div className="flex items-center gap-1.5 mt-2 sm:mt-3">

            <div className="flex items-center gap-1 bg-green-600 text-white px-1.5 py-1 rounded-md text-[10px] sm:text-xs font-semibold">
              {rating}

              <Star
                size={12}
                fill="currentColor"
              />
            </div>

            <span className="text-[10px] sm:text-xs text-gray-500">
              120 Reviews
            </span>
          </div>

          {/* FEATURES */}
          {features?.length > 0 && (
            <div className="mt-2">
              <p className="text-[10px] sm:text-xs text-gray-500 line-clamp-1">
                ✓ {features[0]}
              </p>
            </div>
          )}

          {/* PRICE */}
          <div className="mt-3">

            <div className="flex items-center gap-1.5 flex-wrap">

              <span className="text-lg sm:text-2xl font-bold text-black">
                ₹{price.toLocaleString("en-IN")}
              </span>

              <span className="text-[11px] sm:text-sm line-through text-gray-400">
                ₹ {originalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="text-[10px] sm:text-xs text-green-600 font-medium mt-1">Free Delivery</p>
          </div>

          {/* BUTTON */}
          <button
            onClick={handleAdd}
            className={`w-full mt-3 h-9 sm:h-11 rounded-lg sm:rounded-xl text-[12px] sm:text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 ${added
              ? "bg-green-600 text-white"
              : "bg-black hover:bg-gray-900 text-white"
              }`}
          >
            <ShoppingCart size={16} />

            {added
              ? "Added"
              : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}