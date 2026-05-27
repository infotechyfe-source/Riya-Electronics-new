"use client";

import { useEffect, useMemo, useState } from "react";

import AdminLayout from "@/components/admin/AdminLayout";

import {
  Search,
  Eye,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock3,
  RefreshCcw,
  Trash2,
  Loader2,
  Phone,
} from "lucide-react";

import Link from "next/link";

import { supabase } from "@/lib/supabaseClient";

/* =========================
   STATUS OPTIONS
========================= */

const STATUS_OPTIONS = [
  {
    label: "Verification Pending",
    value: "pending_verification",
    color:
      "bg-amber-100 text-amber-700 border-amber-200",
  },

  {
    label: "Processing",
    value: "processing",
    color:
      "bg-indigo-100 text-indigo-700 border-indigo-200",
  },

  {
    label: "Shipping",
    value: "shipping",
    color:
      "bg-purple-100 text-purple-700 border-purple-200",
  },

  {
    label: "Shipped",
    value: "shipped",
    color:
      "bg-blue-100 text-blue-700 border-blue-200",
  },

  {
    label: "Delivered",
    value: "delivered",
    color:
      "bg-green-100 text-green-700 border-green-200",
  },

  {
    label: "Completed",
    value: "completed",
    color:
      "bg-emerald-100 text-emerald-700 border-emerald-200",
  },

  {
    label: "Cancelled",
    value: "cancelled",
    color:
      "bg-red-100 text-red-700 border-red-200",
  },
];

/* =========================
   TYPES
========================= */

type OrderItem = {
  id?: string;
  name?: string;
  title?: string;
  image?: string;
  price?: number;
  quantity?: number;
};

type OrderType = {
  id: string;

  user_id?: string;

  first_name?: string;

  last_name?: string;

  email?: string;

  phone?: string;

  address?: string;

  city?: string;

  state?: string;

  pincode?: string;

  total_amount?: number;

  advance_paid?: number;

  balance_due?: number;

  payment_method?: string;

  payment_status?: string;

  status?: string;

  order_status?: string;

  created_at?: string;

  items?: OrderItem[] | string;

  delivery_name?: string;

  delivery_phone?: string;

  show_pay_button?: boolean;
};

/* =========================
   PAGE
========================= */

export default function Orders() {
  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [orders, setOrders] = useState<
    OrderType[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState("");

  const [page, setPage] = useState(1);

  const LIMIT = 10;

  const [deliveryInputs, setDeliveryInputs] =
    useState<
      Record<
        string,
        {
          name: string;
          phone: string;
        }
      >
    >({});

  /* =========================
     FETCH ORDERS
  ========================= */

  useEffect(() => {
    fetchOrders(1);
  }, [statusFilter]);

  const fetchOrders = async (
    currentPage = 1
  ) => {
    try {
      setLoading(true);

      let query = supabase
        .from("orders")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (statusFilter !== "all") {
        query = query.eq(
          "order_status",
          statusFilter
        );
      }

      if (search.trim()) {
        query = query.or(`
          first_name.ilike.%${search}%,
          last_name.ilike.%${search}%,
          phone.ilike.%${search}%,
          id.ilike.%${search}%
        `);
      }

      const from =
        (currentPage - 1) * LIMIT;

      const to = from + LIMIT - 1;

      query = query.range(from, to);

      const { data, error } =
        await query;

      if (error) throw error;

      const formatted =
        (data || []).map((o: any) => ({
          ...o,

          items:
            typeof o.items === "string"
              ? JSON.parse(o.items)
              : o.items || [],
        }));

      setOrders(formatted);

      setPage(currentPage);
    } catch (err: any) {
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     UPDATE STATUS
  ========================= */

  const updateOrderStatus = async (
    orderId: string,
    newStatus: string
  ) => {
    try {
      setActionLoading(orderId);

      const { error } = await supabase
        .from("orders")
        .update({
          order_status: newStatus,
          status: newStatus,
        })
        .eq("id", orderId);

      if (error) throw error;

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
              ...o,
              order_status:
                newStatus,
              status: newStatus,
            }
            : o
        )
      );
    } catch (err: any) {
      console.log(err.message);
    } finally {
      setActionLoading("");
    }
  };

  /* =========================
     DELETE ORDER
  ========================= */

  const deleteOrder = async (
    orderId: string
  ) => {
    const confirmDelete = confirm(
      "Delete this order?"
    );

    if (!confirmDelete) return;

    try {
      setActionLoading(orderId);

      const { error } = await supabase
        .from("orders")
        .delete()
        .eq("id", orderId);

      if (error) throw error;

      setOrders((prev) =>
        prev.filter(
          (o) => o.id !== orderId
        )
      );
    } catch (err: any) {
      console.log(err.message);
    } finally {
      setActionLoading("");
    }
  };

  /* =========================
     UPDATE DELIVERY
  ========================= */

  const updateDelivery = async (
    orderId: string
  ) => {
    try {
      setActionLoading(orderId);

      const input =
        deliveryInputs[orderId];

      const { error } =
        await supabase
          .from("orders")
          .update({
            delivery_name:
              input?.name,

            delivery_phone:
              input?.phone,
          })
          .eq("id", orderId);

      if (error) throw error;

      fetchOrders(page);
    } catch (err: any) {
      console.log(err.message);
    } finally {
      setActionLoading("");
    }
  };

  /* =========================
     TOGGLE PAYMENT BUTTON
  ========================= */

  const togglePayButton = async (
    orderId: string,
    current: boolean
  ) => {
    try {
      setActionLoading(orderId);

      const { error } =
        await supabase
          .from("orders")
          .update({
            show_pay_button:
              !current,
          })
          .eq("id", orderId);

      if (error) throw error;

      fetchOrders(page);
    } catch (err: any) {
      console.log(err.message);
    } finally {
      setActionLoading("");
    }
  };

  /* =========================
     STATS
  ========================= */

  const stats = useMemo(() => {
    return {
      total: orders.length,

      delivered: orders.filter(
        (o) =>
          o.order_status ===
          "delivered"
      ).length,

      pending: orders.filter(
        (o) =>
          o.order_status ===
          "pending_verification"
      ).length,

      cancelled: orders.filter(
        (o) =>
          o.order_status ===
          "cancelled"
      ).length,
    };
  }, [orders]);

  return (
    <AdminLayout>
      <div className="max-w-[1400px] mx-auto space-y-8">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">

          <div>
            <h1 className="text-3xl font-black">
              Orders
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage all customer orders
            </p>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">

            <div className="flex-1 relative">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full lg:w-80 pl-11 pr-4 h-12 rounded-2xl border border-gray-200 bg-white outline-none"
              />
            </div>

            <button
              onClick={() =>
                fetchOrders(page)
              }
              className="h-12 px-5 rounded-2xl bg-black text-white flex items-center gap-2"
            >
              <RefreshCcw size={18} />
              Refresh
            </button>
          </div>
        </div>

        {/* FILTERS */}
        <div className="overflow-x-auto no-scrollbar">

          <div className="inline-flex p-1 bg-gray-100 rounded-2xl">

            <button
              onClick={() =>
                setStatusFilter(
                  "all"
                )
              }
              className={`px-5 py-2 rounded-xl text-xs font-black uppercase ${statusFilter ===
                  "all"
                  ? "bg-white shadow text-black"
                  : "text-gray-500"
                }`}
            >
              All
            </button>

            {STATUS_OPTIONS.map(
              (opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    setStatusFilter(
                      opt.value
                    )
                  }
                  className={`px-5 py-2 rounded-xl text-xs font-black uppercase whitespace-nowrap ${statusFilter ===
                      opt.value
                      ? "bg-white shadow text-black"
                      : "text-gray-500"
                    }`}
                >
                  {opt.label}
                </button>
              )
            )}
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">

          <StatCard
            title="Total Orders"
            value={stats.total}
            icon={<Package size={22} />}
          />

          <StatCard
            title="Delivered"
            value={stats.delivered}
            icon={
              <CheckCircle size={22} />
            }
          />

          <StatCard
            title="Pending"
            value={stats.pending}
            icon={<Clock3 size={22} />}
          />

          <StatCard
            title="Cancelled"
            value={stats.cancelled}
            icon={<XCircle size={22} />}
          />
        </div>

        {/* ORDERS */}
        <div className="space-y-6">

          {loading ? (
            <div className="h-96 flex items-center justify-center">

              <Loader2 className="animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-[32px] p-20 text-center border">

              <Package
                size={48}
                className="mx-auto text-gray-300"
              />

              <h2 className="text-2xl font-black mt-5">
                No Orders Found
              </h2>
            </div>
          ) : (
            orders.map((o) => {
              const due =
                Number(
                  o.balance_due || 0
                );

              return (
                <div
                  key={o.id}
                  className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden"
                >

                  {/* TOP */}
                  <div className="px-6 py-4 bg-gray-50 border-b flex flex-wrap items-center justify-between gap-4">

                    <div>

                      <h2 className="font-black text-lg">
                        #{o.id.slice(0, 10)}
                      </h2>

                      <p className="text-xs text-gray-500">
                        {new Date(
                          o.created_at || ""
                        ).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">

                      <select
                        value={
                          o.order_status
                        }
                        onChange={(e) =>
                          updateOrderStatus(
                            o.id,
                            e.target
                              .value
                          )
                        }
                        className="px-4 py-2 rounded-xl border text-xs font-bold"
                      >
                        {STATUS_OPTIONS.map(
                          (s) => (
                            <option
                              key={
                                s.value
                              }
                              value={
                                s.value
                              }
                            >
                              {
                                s.label
                              }
                            </option>
                          )
                        )}
                      </select>

                      <Link
                        href={`/orders/${o.id}`}
                      >
                        <button className="h-11 px-4 rounded-xl border flex items-center gap-2">
                          <Eye size={16} />
                          View
                        </button>
                      </Link>

                      <button
                        onClick={() =>
                          deleteOrder(
                            o.id
                          )
                        }
                        className="p-3 rounded-xl bg-red-50 text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* BODY */}
                  <div className="grid xl:grid-cols-[320px_1fr]">

                    {/* LEFT */}
                    <div className="p-6 border-r bg-gray-50/40">

                      <p className="text-[10px] font-black uppercase text-orange-500 mb-2">
                        Customer
                      </p>

                      <h3 className="text-xl font-black">
                        {o.first_name}{" "}
                        {o.last_name}
                      </h3>

                      <div className="mt-4 space-y-2">

                        <div className="bg-white border rounded-xl p-3 text-sm font-semibold">
                          <Phone
                            size={14}
                            className="inline mr-2"
                          />
                          {o.phone}
                        </div>

                        <div className="bg-white border rounded-xl p-3 text-sm">
                          {o.email}
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mt-5">

                        <p className="text-[10px] font-black uppercase text-blue-600 mb-2">
                          Shipping Address
                        </p>

                        <p className="text-sm font-semibold leading-6">
                          {o.address}
                        </p>

                        <p className="text-xs text-blue-600 font-bold mt-2 uppercase">
                          {o.city},{" "}
                          {o.state} -{" "}
                          {o.pincode}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="p-6">

                      {/* ITEMS */}
                      <div className="space-y-3">

                       {Array.isArray(o.items) &&
  o.items.map(
                          (
                            item: any,
                            i: number
                          ) => (
                            <div
                              key={i}
                              className="flex items-center gap-4 p-4 border rounded-2xl"
                            >

                              <img
                                src={
                                  item.image ||
                                  "/placeholder.png"
                                }
                                alt=""
                                className="w-14 h-14 rounded-xl object-cover border"
                              />

                              <div className="flex-1">

                                <h3 className="font-black text-sm">
                                  {item.name}
                                </h3>

                                <p className="text-xs text-gray-500 mt-1">
                                  ₹
                                  {
                                    item.price
                                  }{" "}
                                  ×{" "}
                                  {
                                    item.quantity
                                  }
                                </p>
                              </div>

                              <div className="font-black">
                                ₹
                                {Number(
                                  item.price *
                                  item.quantity
                                ).toLocaleString(
                                  "en-IN"
                                )}
                              </div>
                            </div>
                          )
                        )}
                      </div>

                      {/* DELIVERY */}
                      <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-2xl p-4">

                        <h3 className="text-xs font-black uppercase text-indigo-700 mb-4">
                          Delivery Partner
                        </h3>

                        <div className="space-y-3">

                          <input
                            type="text"
                            placeholder="Partner Name"
                            value={
                              deliveryInputs[
                                o.id
                              ]?.name ||
                              o.delivery_name ||
                              ""
                            }
                            onChange={(
                              e
                            ) =>
                              setDeliveryInputs(
                                {
                                  ...deliveryInputs,
                                  [o.id]:
                                  {
                                    name: e
                                      .target
                                      .value,

                                    phone:
                                      deliveryInputs[
                                        o
                                          .id
                                      ]
                                        ?.phone ||
                                      o.delivery_phone ||
                                      "",
                                  },
                                }
                              )
                            }
                            className="w-full px-4 py-3 rounded-xl border outline-none"
                          />

                          <input
                            type="text"
                            placeholder="Phone"
                            value={
                              deliveryInputs[
                                o.id
                              ]?.phone ||
                              o.delivery_phone ||
                              ""
                            }
                            onChange={(
                              e
                            ) =>
                              setDeliveryInputs(
                                {
                                  ...deliveryInputs,
                                  [o.id]:
                                  {
                                    name:
                                      deliveryInputs[
                                        o
                                          .id
                                      ]
                                        ?.name ||
                                      o.delivery_name ||
                                      "",

                                    phone:
                                      e
                                        .target
                                        .value,
                                  },
                                }
                              )
                            }
                            className="w-full px-4 py-3 rounded-xl border outline-none"
                          />

                          <button
                            onClick={() =>
                              updateDelivery(
                                o.id
                              )
                            }
                            className="w-full bg-indigo-600 text-white rounded-xl py-3 text-xs font-black uppercase"
                          >
                            Save Partner
                          </button>
                        </div>
                      </div>

                      {/* PAYMENT */}
                      {o.payment_method ===
                        "cod" &&
                        due > 0 && (
                          <div className="mt-6 bg-green-50 border border-green-100 rounded-2xl p-4">

                            <div className="flex items-center justify-between">

                              <div>

                                <p className="text-xs font-black uppercase text-green-700">
                                  Remaining Payment
                                </p>

                                <h2 className="text-2xl font-black text-green-700 mt-1">
                                  ₹
                                  {Number(
                                    due
                                  ).toLocaleString(
                                    "en-IN"
                                  )}
                                </h2>
                              </div>

                              <button
                                onClick={() =>
                                  togglePayButton(
                                    o.id,
                                    o.show_pay_button ||
                                    false
                                  )
                                }
                                className={`px-5 py-3 rounded-xl text-xs font-black uppercase ${o.show_pay_button
                                    ? "bg-red-500 text-white"
                                    : "bg-green-600 text-white"
                                  }`}
                              >
                                {o.show_pay_button
                                  ? "Disable Payment"
                                  : "Enable Payment"}
                              </button>
                            </div>
                          </div>
                        )}

                      {/* TOTAL */}
                      <div className="grid grid-cols-3 gap-3 mt-6">

                        <div className="bg-gray-50 rounded-xl p-4 text-center">

                          <p className="text-[10px] uppercase font-black text-gray-400">
                            Total
                          </p>

                          <h2 className="text-lg font-black mt-1">
                            ₹
                            {Number(
                              o.total_amount
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </h2>
                        </div>

                        <div className="bg-green-50 rounded-xl p-4 text-center">

                          <p className="text-[10px] uppercase font-black text-green-500">
                            Paid
                          </p>

                          <h2 className="text-lg font-black mt-1 text-green-700">
                            ₹
                            {Number(
                              o.advance_paid ||
                              0
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </h2>
                        </div>

                        <div className="bg-red-50 rounded-xl p-4 text-center">

                          <p className="text-[10px] uppercase font-black text-red-500">
                            Due
                          </p>

                          <h2 className="text-lg font-black mt-1 text-red-700">
                            ₹
                            {Number(
                              due
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </h2>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

/* =========================
   STAT CARD
========================= */

function StatCard({
  title,
  value,
  icon,
}: any) {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-5">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl font-black mt-2">
            {value}
          </h2>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  );
}