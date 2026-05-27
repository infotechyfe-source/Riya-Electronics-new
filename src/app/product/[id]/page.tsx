"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import ReviewsSection from "@/components/ReviewsSection";

import {Star, ShoppingCart, ChevronRight, ShieldCheck, Truck, RotateCcw, Minus, Plus, BadgeCheck, Share2, Check, Zap, CreditCard, MapPin,} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";
import { useCart } from "../../../context/CartContext";

import ProductCard from "@/components/ProductCard";
import DealsSection from "@/components/DealsSection";

export default function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const router = useRouter();

  const { addToCart } = useCart();

  const [product, setProduct] =
    useState<any>(null);
  const [offers, setOffers] = useState<any[]>([]);

  const [relatedProducts, setRelatedProducts] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedImage, setSelectedImage] =
    useState(0);

  const [quantity, setQuantity] =
    useState(1);

  const [activeTab, setActiveTab] =
    useState("description");

  const [isAdded, setIsAdded] =
    useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const { data, error } =
          await supabase
            .from("products")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;

        setProduct(data);
        const { data: offersData } = await supabase
          .from("offers")
          .select("*")
          .eq("is_active", true);

        setOffers(offersData || []);
        const { data: related } =
          await supabase
            .from("products")
            .select("*")
            .eq("category", data.category)
            .neq("id", data.id)
            .limit(4);

        setRelatedProducts(
          related || []
        );
      } catch (err: any) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);


  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-8 animate-pulse">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6">

          <div className="space-y-4">

            <div className="aspect-square rounded-2xl bg-gray-200" />

            <div className="flex gap-3">
              {[...Array(4)].map(
                (_, i) => (
                  <div
                    key={i}
                    className="w-20 h-20 rounded-xl bg-gray-200"
                  />
                )
              )}
            </div>
          </div>

          <div className="space-y-4">

            <div className="h-8 bg-gray-200 rounded w-3/4" />

            <div className="h-5 bg-gray-100 rounded w-40" />

            <div className="h-10 bg-gray-200 rounded w-52" />

            <div className="h-28 bg-gray-100 rounded-2xl" />

            <div className="h-14 bg-gray-300 rounded-2xl" />

            <div className="h-14 bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">
          Product not found
        </h2>

        <button
          onClick={() =>
            router.push("/")
          }
          className="mt-5 px-6 py-3 rounded-xl bg-black text-white"
        >
          Go Home
        </button>
      </div>
    );
  }
  const images = [
    product.image,
    ...(product.images || []),
  ];

  const originalPrice = Math.round(
    product.price * 1.25
  );

  const savings =
    originalPrice - product.price;

  const discount =
    Math.round(
      (savings / originalPrice) * 100
    );

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
      image:
        images[selectedImage],
    });

    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  const handleBuyNow = () => {
    handleAddToCart();

    router.push("/cart");
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } catch (err) { }
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-24 md:pb-0">

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-xs text-gray-500 overflow-x-auto whitespace-nowrap mb-4 md:mb-6">

          <Link href="/">
            Home
          </Link>

          <ChevronRight size={14} />

          <Link href="/products">
            Products
          </Link>

          <ChevronRight size={14} />

          <span className="text-black font-medium">
            {product.name}
          </span>
        </div>

        {/* PRODUCT */}
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-8">

          {/* LEFT */}
          <div className="space-y-4">

            {/* IMAGE */}
            <div className=" rounded-2xl border overflow-hidden relative">

              <div className="absolute top-3 left-3 z-10 flex gap-2">

                <span className="bg-black text-white text-[10px] px-3 py-1 rounded-full font-semibold">
                  {product.badge ||
                    "Best Seller"}
                </span>

                <span className="bg-green-600 text-white text-[10px] px-3 py-1 rounded-full font-semibold">
                  {discount}% OFF
                </span>
              </div>

              <button aria-label="share"
                onClick={handleShare}
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
              >
                <Share2 size={17} />
              </button>

              <div className="relative aspect-square">

                <Image
                  src={
                    images[
                    selectedImage
                    ]
                  }
                  alt={product.name}
                  fill
                  priority
                  className="object-cover  hover:scale-105 transition duration-500"
                />
              </div>
            </div>

            {/* THUMBNAILS */}
            <div className="flex gap-3 overflow-x-auto pb-1">

              {images.map(
                (
                  img: string,
                  i: number
                ) => (
                  <button aria-label="thumbnail"
                    key={i}
                    onClick={() =>
                      setSelectedImage(
                        i
                      )
                    }
                    className={`relative min-w-[75px] md:min-w-[90px] h-[75px] md:h-[90px] rounded-xl overflow-hidden border-2 ${selectedImage ===
                      i
                      ? "border-black"
                      : "border-gray-200"
                      }`}
                  >
                    <Image
                      src={img}
                      alt="thumb"
                      fill
                      className="object-cover"
                    />
                  </button>
                )
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4 lg:sticky lg:top-24 h-fit">

            <div className="bg-white rounded-2xl border p-4 md:p-6">

              {/* VERIFIED */}
              <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">

                <BadgeCheck size={16} />

                Verified Product
              </div>

              {/* TITLE */}
              <h1 className="text-2xl md:text-4xl font-black mt-3 leading-tight">
                {product.name}
              </h1>

              {/* BRAND */}
              <div className="mt-3 text-sm text-gray-500">

                Brand:
                <span className="font-semibold text-black ml-2">
                  {product.brand ||
                    "Premium Brand"}
                </span>
              </div>

              {/* RATING */}
              <div className="flex items-center gap-3 mt-4 flex-wrap">

                <div className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-md text-sm font-semibold">

                  {product.rating ||
                    4.5}

                  <Star
                    size={14}
                    fill="currentColor"
                  />
                </div>

                <span className="text-sm text-gray-500">
                  {product.num_reviews ||
                    120}{" "}
                  Reviews
                </span>

                <span className="text-sm text-gray-500">
                  500+ Sold
                </span>
              </div>

              {/* PRICE */}
              <div className="mt-6">

                <div className="flex items-end gap-3 flex-wrap">

                  <h2 className="text-4xl font-black">
                    ₹
                    {product.price.toLocaleString(
                      "en-IN"
                    )}
                  </h2>

                  <span className="text-lg text-gray-400 line-through">
                    ₹
                    {originalPrice.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                  <span className="text-green-600 font-bold">
                    {discount}% OFF
                  </span>
                </div>

                <p className="text-sm text-green-700 mt-2 font-medium">
                  You save ₹
                  {savings.toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>

              <div className="space-y-3">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="flex items-start gap-3 bg-white rounded-xl p-3 border"
                  >
                    {/* ICON */}
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                      {offer.icon === "zap" && (
                        <Zap size={18} className="text-green-600" />
                      )}

                      {offer.icon === "credit-card" && (
                        <CreditCard
                          size={18}
                          className="text-blue-600"
                        />
                      )}

                      {offer.icon === "truck" && (
                        <Truck
                          size={18}
                          className="text-orange-600"
                        />
                      )}
                    </div>

                    {/* TEXT */}
                    <div>
                      <p className="font-semibold text-sm">
                        {offer.title}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {offer.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* STOCK */}
              <div className="mt-5">

                {(product.count_in_stock ||
                  10) > 0 ? (
                  <div className="inline-flex items-center gap-2 text-sm bg-green-50 text-green-700 px-4 py-2 rounded-full font-medium">

                    <div className="w-2 h-2 rounded-full bg-green-600" />

                    In Stock
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 text-sm bg-red-50 text-red-700 px-4 py-2 rounded-full font-medium">

                    Out of Stock
                  </div>
                )}
              </div>

              {/* DELIVERY */}
              <div className="mt-6 border rounded-2xl p-4">

                <div className="flex gap-3">

                  <MapPin
                    size={18}
                    className="mt-1"
                  />

                  <div>

                    <p className="font-semibold text-sm">
                      Deliver to
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Delivery within
                      3-5 days
                    </p>

                    <p className="text-sm text-green-700 mt-1 font-medium">
                      Free Delivery
                    </p>
                  </div>
                </div>
              </div>

              {/* QUANTITY */}
              <div className="mt-6 flex items-center justify-between border p-2 rounded-2xl">

                <span className="font-bold text-10px pl-5px">
                  Quantity
                </span>

                <div className="flex items-center border rounded-xl overflow-hidden">

                  <button
                    aria-label="minus"
                    onClick={() =>
                      setQuantity(
                        (prev) => prev > 1 ? prev - 1 : 1
                      )
                    }
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                  >
                    <Minus size={15} />
                  </button>

                  <div className="w-12 text-center font-bold text-10px">
                    {quantity}
                  </div>

                  <button aria-label="plus"
                    onClick={() =>
                      setQuantity(
                        (prev) => prev + 1
                      )
                    }
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              {/* SERVICES */}
              <div className="grid grid-cols-3 gap-3 mt-7">

                <div className="bg-[#f8f8f8] rounded-xl p-3 text-center border">

                  <Truck
                    size={18}
                    className="mx-auto mb-2"
                  />

                  <p className="text-[11px] font-semibold">
                    Free Delivery
                  </p>
                </div>

                <div className="bg-[#f8f8f8] rounded-xl p-3 text-center border">

                  <RotateCcw
                    size={18}
                    className="mx-auto mb-2"
                  />

                  <p className="text-[11px] font-semibold">
                    Easy Returns
                  </p>
                </div>

                <div className="bg-[#f8f8f8] rounded-xl p-3 text-center border">

                  <ShieldCheck
                    size={18}
                    className="mx-auto mb-2"
                  />

                  <p className="text-[11px] font-semibold">
                    Secure Payment
                  </p>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-3 mt-7">

                <button
                  onClick={
                    handleAddToCart
                  }
                  className={`h-12 md:h-14 rounded-xl font-semibold flex items-center justify-center gap-2 transition ${isAdded
                    ? "bg-green-600 text-white"
                    : "bg-black text-white hover:bg-gray-900"
                    }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={18} />
                      Added
                    </>
                  ) : (
                    <>
                      <ShoppingCart
                        size={18}
                      />
                      Cart
                    </>
                  )}
                </button>

                <button
                  onClick={
                    handleBuyNow
                  }
                  className="h-12 md:h-14 rounded-xl bg-yellow-400 hover:bg-yellow-300 font-bold"
                >
                  Buy Now
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-8 bg-white rounded-2xl border overflow-hidden">

          {/* TAB BUTTONS */}
          <div className="flex overflow-x-auto border-b">

            {[
              "description",
              "features",
              "specifications",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setActiveTab(
                    tab
                  )
                }
                className={`px-5 py-4 text-sm font-semibold capitalize whitespace-nowrap ${activeTab ===
                  tab
                  ? "border-b-2 border-black text-black"
                  : "text-gray-500"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB CONTENT */}
          <div className="p-5 md:p-7">

            {/* DESCRIPTION */}
            {activeTab ===
              "description" && (
                <div>

                  <h2 className="text-xl font-bold mb-4">
                    Product
                    Description
                  </h2>

                  <p className="text-gray-600 leading-8 text-sm md:text-base">
                    {product.description}
                  </p>
                </div>
              )}

            {/* FEATURES */}
            {activeTab ===
              "features" && (
                <div>

                  <h2 className="text-xl font-bold mb-5">
                    Key Features
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">

                    {product.features?.map(
                      (
                        feature: string,
                        i: number
                      ) => (
                        <div
                          key={i}
                          className="bg-[#f8f8f8] border rounded-2xl p-4 text-sm font-medium"
                        >
                          ✓{" "}
                          {feature}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

            {/* SPECIFICATIONS */}
            {activeTab ===
              "specifications" && (
                <div>

                  <h2 className="text-xl font-bold mb-5">
                    Specifications
                  </h2>

                  <div className="overflow-x-auto">

                    <table className="w-full text-sm">

                      <tbody>

                        <tr className="border-b">
                          <td className="py-4 font-semibold w-40">
                            Brand
                          </td>

                          <td className="py-4 text-gray-600">
                            {product.brand}
                          </td>
                        </tr>

                        <tr className="border-b">
                          <td className="py-4 font-semibold">
                            Category
                          </td>

                          <td className="py-4 text-gray-600">
                            {
                              product.category
                            }
                          </td>
                        </tr>

                        <tr className="border-b">
                          <td className="py-4 font-semibold">
                            Warranty
                          </td>

                          <td className="py-4 text-gray-600">
                            1 Year
                            Warranty
                          </td>
                        </tr>

                        <tr className="border-b">
                          <td className="py-4 font-semibold">
                            Return
                          </td>

                          <td className="py-4 text-gray-600">
                            7 Days
                            Replacement
                          </td>
                        </tr>

                        <tr>
                          <td className="py-4 font-semibold">
                            Delivery
                          </td>

                          <td className="py-4 text-gray-600">
                            Free Delivery
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
          </div>
        </div>

        <ReviewsSection productId={product.id} />

        {/* RELATED */}
        <div className="mt-12">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl md:text-3xl font-black">
              Related Products
            </h2>

            <Link
              href="/products"
              className="text-sm font-semibold"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

            {relatedProducts.map(
              (item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  image={
                    item
                      .images?.[0] ||
                    item.image
                  }
                  brand={item.brand}
                  category={
                    item.category
                  }
                  features={
                    item.features
                  }
                  badge={
                    item.badge
                  }
                />
              )
            )}
          </div>
        </div>

        {/* DEALS */}
        <div className="mt-14">
          <DealsSection />
        </div>
      </div>

      {/* MOBILE FIXED BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 grid grid-cols-2 gap-3 md:hidden z-50">

        <button
          onClick={
            handleAddToCart
          }
          className="h-12 rounded-xl border font-semibold text-sm"
        >
          Add To Cart
        </button>

        <button
          onClick={
            handleBuyNow
          }
          className="h-12 rounded-xl bg-yellow-400 font-bold text-sm"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}