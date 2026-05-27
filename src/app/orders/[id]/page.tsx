"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Truck,
  CheckCircle2,
  Package,
  ChevronLeft,
  Clock,
  MapPin,
  CreditCard,
  Receipt,
  Phone,
  Copy,
  Check,
  Download,
  User,
  Wallet,
  AlertCircle,
  ExternalLink,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";

/* =========================================
    TYPES
========================================= */
interface OrderItem {
  id?: string;
  name: string;
  price: number | string;
  quantity: number;
  image?: string;
}

interface OrderDetailsData {
  id: string;
  created_at: string;
  items: OrderItem[] | string;
  total_amount?: number;
  total?: number;
  advance_paid?: number;
  balance_due?: number;
  first_name?: string;
  last_name?: string;
  status?: string;
  order_status?: string;
  payment_method?: string;
  payment_status?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  delivery_name?: string;
  delivery_phone?: string;
}

export default function OrderDetails() {
  const params = useParams();
  const id = params?.id as string;

  const [order, setOrder] = useState<OrderDetailsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  /* =========================================
      GET DATA FROM DATABASE
  ========================================= */
  useEffect(() => {
    if (!id) return;

    const fetchOrder = async () => {
      try {
        setLoading(true);

        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;

        let parsedItems: OrderItem[] = [];
        if (data?.items) {
          try {
            parsedItems = typeof data.items === "string" ? JSON.parse(data.items) : data.items;
          } catch {
            parsedItems = [];
          }
        }

        setOrder({
          ...data,
          items: parsedItems,
        });
      } catch (err) {
        console.error("Error loading order:", err);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  /* =========================================
      MATH & TEXT CALCULATIONS
  ========================================= */
  const items = useMemo(() => {
    return Array.isArray(order?.items) ? order.items : [];
  }, [order?.items]);

  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => {
      const price = Number(item?.price) || 0;
      const qty = Number(item?.quantity) || 1;
      return acc + price * qty;
    }, 0);
  }, [items]);

  const total = Number(order?.total_amount) || Number(order?.total) || subtotal;
  const advancePaid = Number(order?.advance_paid) || 0;
  const balanceDue = Number(order?.balance_due) || 0;
  const customerName = `${order?.first_name || ""} ${order?.last_name || ""}`.trim();
  const rawStatus = order?.status || order?.order_status || "pending";
  const normalizedStatus = rawStatus.toLowerCase();
  const paymentMethod = order?.payment_method || "COD";
  const paymentStatus = (order?.payment_status || "pending").toLowerCase();

  // Progress Tracker Step
  const step = useMemo(() => {
    if (normalizedStatus === "delivered") return 4;
    if (normalizedStatus === "shipped") return 3;
    if (normalizedStatus === "processing") return 2;
    if (["pending_verification", "placed", "pending"].includes(normalizedStatus)) return 1;
    return 0;
  }, [normalizedStatus]);

  // Order Status Styles
  const statusConfig = useMemo(() => {
    switch (normalizedStatus) {
      case "delivered":
        return { text: "Delivered", style: "bg-green-50 text-green-700 border-green-200" };
      case "shipped":
        return { text: "Shipped", style: "bg-blue-50 text-blue-700 border-blue-200" };
      case "processing":
        return { text: "Processing", style: "bg-amber-50 text-amber-700 border-amber-200" };
      case "cancelled":
        return { text: "Cancelled", style: "bg-red-50 text-red-700 border-red-200" };
      default:
        return { text: rawStatus, style: "bg-gray-50 text-gray-700 border-gray-200" };
    }
  }, [normalizedStatus, rawStatus]);

  // Payment Status Styles
  const paymentStyle = useMemo(() => {
    if (paymentStatus === "paid") return "bg-green-50 text-green-700 border-green-200";
    if (paymentStatus === "partially_paid") return "bg-orange-50 text-orange-700 border-orange-200";
    return "bg-red-50 text-red-700 border-red-200";
  }, [paymentStatus]);

  const handleCopyId = async () => {
    if (!order?.id) return;
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.warn("Could not copy text.");
    }
  };

  /* =========================================
      LOADING SHIMMER
  ========================================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="h-6 bg-gray-200 rounded w-24" />
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="space-y-3">
              <div className="h-10 bg-gray-200 rounded w-64" />
              <div className="h-4 bg-gray-200 rounded w-40" />
            </div>
            <div className="h-14 bg-gray-200 rounded-2xl w-44" />
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-40 bg-gray-200 rounded-2xl" />
              <div className="h-80 bg-gray-200 rounded-2xl" />
            </div>
            <div className="h-96 bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  /* =========================================
      NOT FOUND ERROR SCREEN
  ========================================= */
  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] px-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 max-w-sm w-full text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-5">
            <AlertCircle size={28} />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Order Not Found</h2>
          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            We couldn't find an order with this ID. Please check the link and try again.
          </p>
          <Link href="/orders" className="block mt-6">
            <button className="w-full h-11 px-6 rounded-xl bg-black text-white text-xs font-bold transition hover:bg-gray-900">
              Go Back to Orders
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 antialiased pb-16">

      {/* TOP NAVBAR / HEADER */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30 backdrop-blur-md bg-white/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div className="space-y-1">
              <Link
                href="/orders"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-black uppercase tracking-wider transition-colors"
              >
                <ChevronLeft size={14} /> Back to Orders
              </Link>
              <div className="flex items-center flex-wrap gap-3 mt-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                  Order Details
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full border text-xs font-semibold uppercase tracking-wide ${statusConfig.style}`}>
                  {statusConfig.text}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mt-1">
                <span className="font-mono text-gray-600 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 flex items-center gap-1.5">
                  #{order.id?.slice(0, 8).toUpperCase()}
                  <button onClick={handleCopyId} className="hover:text-black transition">
                    {copied ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                  </button>
                </span>
                <span>•</span>
                <span>Ordered on {new Date(order.created_at).toLocaleDateString(undefined, { dateStyle: "medium" })}</span>
              </div>
            </div>

            {/* Total Amount Card */}
            <div className="bg-black text-white px-6 py-3 rounded-xl flex sm:flex-col justify-between items-center sm:items-end gap-1 shrink-0 shadow-sm">
              <span className="text-[10px] font-medium uppercase tracking-widest text-gray-400">Total Bill</span>
              <span className="text-xl font-bold tracking-tight">₹{total.toLocaleString("en-IN")}</span>
            </div>

          </div>
        </div>
      </div>

      {/* MAIN MAIN BENTO GRID */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid lg:grid-cols-3 gap-8 items-start">

          {/* LEFT CONTENT (TRACKING, ITEMS, ADDRESS) */}
          <div className="lg:col-span-2 space-y-6">

            {/* LIVE TRACKING BAR */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-6">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Delivery Status</h2>
                  <p className="text-xs text-gray-500">Track your package's real-time journey</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-xl text-gray-500">
                  <Truck size={18} />
                </div>
              </div>

              <div className="relative pt-2 pb-4 px-2">
                {/* Background gray line */}
                <div className="absolute top-[26px] left-4 right-4 h-0.5 bg-gray-100 rounded-full z-0" />
                {/* Active black line */}
                <div
                  className="absolute top-[26px] left-4 h-0.5 bg-black rounded-full transition-all duration-500 z-0"
                  style={{ width: step === 1 ? "0%" : step === 2 ? "33%" : step === 3 ? "66%" : step === 4 ? "100%" : "0%" }}
                />

                <div className="grid grid-cols-4 relative z-10">
                  {[
                    { label: "Placed", icon: Package },
                    { label: "Processing", icon: Clock },
                    { label: "Shipped", icon: Truck },
                    { label: "Delivered", icon: CheckCircle2 },
                  ].map((node, i) => {
                    const NodeIcon = node.icon;
                    const isPassed = step >= i + 1;
                    return (
                      <div key={i} className="flex flex-col items-center text-center">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 ${isPassed ? "bg-black text-white border-black shadow-sm" : "bg-white text-gray-400 border-gray-200"
                          }`}>
                          <NodeIcon size={15} />
                        </div>
                        <span className={`text-[11px] font-medium mt-2 transition-colors ${isPassed ? "text-gray-900 font-bold" : "text-gray-400"}`}>
                          {node.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* BASKET / ITEM MANIFEST */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Items Ordered</h2>
                  <p className="text-xs text-gray-500">{items.length} item{items.length > 1 ? 's' : ''} in this package</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-xl text-gray-500">
                  <Receipt size={18} />
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {items.map((item, idx) => (
                  <div key={item.id || idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4">
                      {/* Product Image */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0 flex items-center justify-center text-gray-400">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                        ) : (
                          <ShoppingBag size={20} className="text-gray-300" />
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="space-y-0.5">
                        <h3 className="font-bold text-sm text-gray-900">
                          {item.name}
                        </h3>
                        <p className="text-xs text-gray-400 flex items-center gap-3">
                          <span>Qty: <span className="font-semibold text-gray-700">{item.quantity}</span></span>
                          <span>•</span>
                          <span>Price: ₹{Number(item.price).toLocaleString("en-IN")}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-bold text-sm text-gray-900">
                        ₹{(Number(item.price) * (item.quantity || 1)).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SHIPPING & SHIPPED ADDRESS */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Shipping Details</h2>
                  <p className="text-xs text-gray-500">Where your package is being delivered</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-xl text-gray-500">
                  <MapPin size={18} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Home Address Box */}
                <div className="bg-gray-50/50 border border-gray-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    <User size={12} /> Delivery Address
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900">{customerName || "Customer"}</p>
                    <p className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
                      <Phone size={12} /> {order.phone || "No phone number added"}
                    </p>
                  </div>
                  <div className="text-xs text-gray-600 font-medium leading-relaxed pt-1 border-t border-gray-200/50">
                    {order.address}<br />
                    {order.city}, {order.state} — <span className="font-mono font-bold text-gray-900">{order.pincode}</span>
                  </div>
                </div>

                {/* Delivery Driver Info */}
                <div className="bg-gray-900 text-white rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 text-white/5 pointer-events-none">
                    <Truck size={100} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-medium uppercase tracking-widest text-zinc-400">Estimated Delivery</p>
                    <h3 className="text-lg font-bold tracking-tight">3 - 5 Business Days</h3>
                  </div>

                  {order.delivery_name ? (
                    <div className="mt-4 pt-3 border-t border-white/10 text-xs space-y-0.5">
                      <p className="text-zinc-400 text-[9px] font-semibold uppercase tracking-wider">Delivery Agent</p>
                      <p className="font-bold text-white flex items-center gap-1">{order.delivery_name} <ExternalLink size={10} /></p>
                      <p className="text-zinc-400 font-mono text-[11px]">{order.delivery_phone}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-400 mt-4 font-normal leading-normal">
                      Your order is packed. We will share tracking details as soon as it leaves our warehouse.
                    </p>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COL: BILLING BREAKDOWN & ACTION BUTTONS */}
          <div className="space-y-4 lg:sticky lg:top-24">

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Payment Breakdown</h2>
                  <p className="text-xs text-gray-500">Payment method and split summaries</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-xl text-gray-500">
                  <Wallet size={18} />
                </div>
              </div>

              {/* Status Tags */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 block">Method</span>
                  <span className="text-xs font-bold text-gray-900 uppercase mt-1 block">{paymentMethod}</span>
                </div>
                <div className={`border rounded-xl p-3 ${paymentStyle}`}>
                  <span className="text-[10px] font-medium uppercase tracking-wider opacity-60 block">Status</span>
                  <span className="text-xs font-bold uppercase mt-1 block">{paymentStatus.replace("_", " ")}</span>
                </div>
              </div>

              {/* Pricing Rows */}
              <div className="space-y-2.5 text-xs font-medium text-gray-500 border-t border-gray-50 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Advance Paid</span>
                  <span className="text-gray-900 font-bold">₹{advancePaid.toLocaleString("en-IN")}</span>
                </div>

                {balanceDue > 0 && (
                  <div className="flex justify-between border-t border-dashed border-gray-100 pt-2">
                    <span className="text-red-500 font-medium">Balance Due at Delivery</span>
                    <span className="text-red-600 font-bold">₹{balanceDue.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                  <span className="font-bold text-gray-900 text-sm">Grand Total</span>
                  <span className="font-bold text-gray-900 text-xl tracking-tight">₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-2 pt-2">
                <button className="w-full h-11 rounded-xl bg-black text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-zinc-900 transition-colors shadow-sm active:scale-[0.99]">
                  <Download size={14} /> Download Receipt
                </button>
                <Link href="/products" className="block">
                  <button className="w-full h-11 rounded-xl border border-gray-200 bg-white text-gray-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors active:scale-[0.99]">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </div>

            {/* Security Footnote */}
            <div className="rounded-xl border border-gray-100 bg-white p-4 flex gap-3 items-center">
              <div className="text-gray-400 shrink-0">
                <ShieldCheck size={18} className="text-green-600" />
              </div>
              <p className="text-[11px] text-gray-400 font-medium leading-normal">
                This transaction is secured. Your payment details are encrypted safely.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}