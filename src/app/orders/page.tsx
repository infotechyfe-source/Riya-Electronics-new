"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Package, Truck, CheckCircle, Clock3, XCircle, ShoppingBag, ChevronRight, Search, CreditCard, Wallet, MapPin,
  Phone, CalendarDays, BadgeIndianRupee, Loader2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";

type OrderItem = {
  id?: string;
  name: string;
  image?: string;
  price: number;
  quantity: number;
};

type OrderType = {
  id: string;
  user_id: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  items: OrderItem[];
  total_amount: number;
  advance_paid: number;
  balance_due: number;
  payment_method: string;
  payment_status: string;
  status?: string;
  order_status?: string;
  created_at: string;
  delivery_name?: string;
  delivery_phone?: string;
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", {
            ascending: false,
          });

        if (error) throw error;
        const formatted =
          (data || []).map((order: any) => ({
            ...order,

            items: typeof order.items === "string"
              ? JSON.parse(order.items)
              : order.items || [],
            total_amount: Number(order.total_amount || 0),
            advance_paid: Number(order.advance_paid || 0),
            balance_due: Number(order.balance_due || 0),
          })) || [];

        setOrders(formatted);
      } catch (err) {
        console.error("Orders error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      order.id
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [orders, search]);

  const getStatusStyle = (
    status: string
  ) => {
    const lower = status?.toLowerCase();

    switch (lower) {
      case "delivered":
        return "bg-green-100 text-green-700 border-green-200";

      case "shipped":
        return "bg-blue-100 text-blue-700 border-blue-200";

      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";

      case "processing":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";

      case "pending_verification":
        return "bg-orange-100 text-orange-700 border-orange-200";

      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
    }
  };

  const getStatusIcon = (
    status: string
  ) => {
    const lower = status?.toLowerCase();

    switch (lower) {
      case "delivered":
        return <CheckCircle size={16} />;

      case "shipped":
        return <Truck size={16} />;

      case "cancelled":
        return <XCircle size={16} />;

      default:
        return <Clock3 size={16} />;
    }
  };

  const cancelOrder = async (
    id: string
  ) => {
    const confirmCancel = confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      const { error } = await supabase
        .from("orders")
        .update({
          status: "Cancelled",
          order_status: "Cancelled",
        })
        .eq("id", id);

      if (error) throw error;

      setOrders((prev) =>
        prev.map((o) =>
          o.id === id
            ? {
              ...o,
              status: "Cancelled",
              order_status:
                "Cancelled",
            }
            : o
        )
      );
    } catch (err) {
      console.error(err);

      alert("Failed to cancel order");
    }
  };


  const formatPrice = (
    amount: number
  ) => {
    return `₹${Number(
      amount || 0
    ).toLocaleString("en-IN")}`;
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">

      {/* HEADER */}
      <div className="bg-white border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

          {/* BREADCRUMB */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">

            <Link
              href="/"
              className="hover:text-black transition"
            >
              Home
            </Link>

            <ChevronRight size={14} />

            <span className="text-black font-medium">
              My Orders
            </span>
          </div>

          {/* TOP */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            <div>
              <h1 className="text-3xl md:text-5xl font-black">
                My Orders
              </h1>

              <p className="text-gray-500 mt-3 text-sm md:text-base">
                Track your orders, payment status,
                and delivery updates
              </p>
            </div>

            <Link href="/products">
              <button className="h-12 px-6 rounded-2xl bg-black text-white font-semibold hover:scale-[1.02] transition">
                Continue Shopping
              </button>
            </Link>
          </div>


          {/* SEARCH */}
          <div className="relative mt-8 max-w-md">

            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search order ID..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full h-12 rounded-2xl border border-gray-200 bg-white pl-11 pr-4 outline-none focus:border-black transition"
            />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">

        {/* LOADING */}
        {loading ? (
          <div className="h-[400px] flex items-center justify-center">
            <Loader2 className="animate-spin" size={40} />
          </div>
        ) : filteredOrders.length === 0 ? (

          /* EMPTY STATE */
          <div className="bg-white rounded-[30px] p-10 md:p-16 text-center shadow-sm border border-gray-100">

            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
              <ShoppingBag
                size={38}
                className="text-gray-400"
              />
            </div>

            <h2 className="text-3xl font-black mt-8">
              No Orders Found
            </h2>

            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Looks like you haven't placed any
              orders yet.
            </p>

            <Link href="/products">
              <button className="mt-8 h-12 px-8 rounded-2xl bg-black text-white font-semibold">
                Start Shopping
              </button>
            </Link>
          </div>
        ) : (

          /* ORDERS */
          <div className="space-y-8">

            {filteredOrders.map((order) => {

              const firstItem =
                order.items?.[0];

              const status =
                order.order_status ||
                order.status ||
                "Pending";

              return (
  <div
    key={order.id}
    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all"
  >
    {/* TOP SECTION */}
    <div className="p-5 border-b border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        
        {/* LEFT: Image and Order Info */}
        <div className="flex items-center gap-4">
          {/* Product Image */}
          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100 flex items-center justify-center">
            {firstItem?.image ? (
              <Image
                src={firstItem.image}
                alt={firstItem.name || "Product"}
                fill
                className="object-cover"
                sizes="64px"
              />
            ) : (
              <Package size={24} className="text-gray-400" />
            )}
          </div>

          {/* Text Info */}
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {firstItem?.name || "Order"}
            </h2>
            
            <p className="text-xs text-gray-500 mt-0.5">
              ID: {order.id}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
              <CalendarDays size={14} className="text-gray-400" />
              <span>
                {new Date(order.created_at).toLocaleDateString()}
              </span>
              <span>•</span>
              <span>
                {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            {order.items?.length > 1 && (
              <p className="text-xs text-blue-600 font-medium mt-1">
                + {order.items.length - 1} more item(s)
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: Status and Price */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
          {/* Status Badge */}
          <div
            className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-semibold uppercase ${getStatusStyle(
              status
            )}`}
          >
            {getStatusIcon(status)}
            <span>{status.replace("_", " ")}</span>
          </div>

          {/* Total Price */}
          <div className="text-right">
            <p className="text-xs text-gray-400 sm:block hidden">Total Amount</p>
            <h3 className="text-xl font-bold text-gray-900">
              {formatPrice(order.total_amount)}
            </h3>
          </div>
        </div>

      </div>
    </div>

    {/* BOTTOM SECTION */}
    <div className="p-5 space-y-5">
      
      {/* 3-Column Payment Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        {/* Payment Method */}
        <div className="bg-gray-50 rounded-xl p-3">
          <div className="flex items-center gap-1.5 text-gray-500 font-medium mb-1">
            <Wallet size={14} /> Method
          </div>
          <p className="font-bold text-gray-800 uppercase">{order.payment_method}</p>
          <p className="text-xs text-gray-500 mt-0.5">Status: {order.payment_status}</p>
        </div>

        {/* Paid Amount */}
        <div className="bg-green-50/50 border border-green-100 rounded-xl p-3">
          <div className="flex items-center gap-1.5 text-green-700 font-medium mb-1">
            <CreditCard size={14} /> Paid Amount
          </div>
          <p className="font-bold text-green-700">{formatPrice(order.advance_paid)}</p>
        </div>

        {/* Balance Due */}
        <div className="bg-red-50/50 border border-red-100 rounded-xl p-3">
          <div className="flex items-center gap-1.5 text-red-700 font-medium mb-1">
            <BadgeIndianRupee size={14} /> Balance Due
          </div>
          <p className="font-bold text-red-700">{formatPrice(order.balance_due)}</p>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-gray-50 rounded-xl p-4 flex gap-2.5 text-sm">
        <MapPin size={16} className="text-gray-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-gray-900">
            {order.first_name} {order.last_name} ({order.phone})
          </p>
          <p className="text-gray-600 mt-0.5">
            {order.address}, {order.city}, {order.state} - {order.pincode}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
        <Link href={`/orders/${order.id}`}>
          <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:bg-gray-800 transition">
            View Details
          </button>
        </Link>

        {status.toLowerCase() !== "delivered" && status.toLowerCase() !== "cancelled" && (
          <button
            onClick={() => cancelOrder(order.id)}
            className="h-10 px-4 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition"
          >
            Cancel Order
          </button>
        )}
      </div>

    </div>
  </div>
);
            })}
          </div>
        )}
      </div>
    </div>
  );
}