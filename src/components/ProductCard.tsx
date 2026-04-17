"use client";

import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { Heart, Star, ShoppingCart, AlertCircle } from "lucide-react";
import Link from "next/link";

type Props = {
  id: string;
  name: string;
  price: number;
  image?: string;
  brand?: string;
  rating?: number;
  numReviews?: number;
  countInStock?: number;
};

export default function ProductCard({
  id,
  name,
  price,
  image,
  brand,
  rating = 4.5,
  numReviews = 0,
  countInStock = 0
}: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ id, name, price, image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setLiked(!liked);
  };

  return (
    <Link href={`/product/${id}`} className="block">
      <div className="group border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white relative">

        {/* Image Section */}
        <div className="relative h-48 w-full bg-gray-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              priority={id === "1"}
            />
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <AlertCircle size={24} />
              <span className="text-xs mt-1">No Image</span>
            </div>
          )}

          {/* Dynamic Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
              -20%
            </span>
            {countInStock > 0 && countInStock < 6 && (
              <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                Only {countInStock} left
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleLike}
            className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white transition-colors z-10"
          >
            <Heart
              size={18}
              className={liked ? "text-red-500 fill-red-500" : "text-gray-400"}
            />
          </button>
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-tighter">{brand || "Electronics"}</p>
            {countInStock === 0 && (
              <span className="text-[10px] text-red-500 font-bold uppercase">Out of Stock</span>
            )}
          </div>

          <h3 className="text-md font-bold text-gray-800 line-clamp-1 group-hover:text-blue-600 transition">
            {name}
          </h3>

          {/* Rating & Review Count */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.floor(rating) ? "currentColor" : "none"}
                  className={i < Math.floor(rating) ? "" : "text-gray-200"}
                />
              ))}
            </div>
            <span className="text-[11px] text-gray-400 font-medium">({numReviews})</span>
          </div>

          {/* Price Section */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xl font-extrabold text-gray-900">₹{price.toLocaleString()}</span>
            <span className="text-xs text-gray-400 line-through">
              ₹{price.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          disabled={countInStock === 0}
          onClick={handleAdd}
          className={`w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 ${countInStock === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : added
                ? "bg-green-600 text-white"
                : "bg-black text-white hover:bg-gray-800"
            }`}
        >
          {countInStock === 0 ? (
            "Unavailable"
          ) : added ? (
            "Added to Cart"
          ) : (
            <>
              <ShoppingCart size={16} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </Link>
  );
}