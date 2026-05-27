"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import { supabase } from "@/lib/supabaseClient";

import {
  TrendingUp,
  TrendingDown,
  Package,
  Users,
  ShoppingCart,
  IndianRupee,
  Loader2,
} from "lucide-react";

/* =========================
   TYPES
========================= */

type DashboardStats = {
  revenue: number;
  orders: number;
  users: number;
  products: number;
};

type OrderType = {
  id: string;
  user_name: string;
  total_amount: number;
  payment_status: string;
  order_status: string;
  created_at: string;
};

type ActivityType = {
  id: string;
  message: string;
  created_at: string;
};

/* =========================
   STAT CARD
========================= */

function StatCard({
  title,
  value,
  icon: Icon,
  change,
  positive,
}: any) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-white to-gray-50 border border-gray-100 shadow-sm hover:shadow-lg transition">
      {/* Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-30" />

      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {title}
        </p>

        <div className="p-2 bg-gray-100 rounded-lg">
          <Icon size={18} className="text-gray-700" />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mt-3">
        {value}
      </h2>

      <div className="flex items-center gap-2 mt-2 text-xs">
        {positive ? (
          <TrendingUp size={14} className="text-green-500" />
        ) : (
          <TrendingDown size={14} className="text-red-500" />
        )}

        <span className={positive ? "text-green-600" : "text-red-500"}>
          {change}
        </span>

        <span className="text-gray-400">vs last week</span>
      </div>
    </div>
  );
}

/* =========================
   DASHBOARD
========================= */

export default function Dashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState<DashboardStats>({
    revenue: 0,
    orders: 0,
    users: 0,
    products: 0,
  });

  const [recentOrders, setRecentOrders] = useState<OrderType[]>([]);
  const [activities, setActivities] = useState<ActivityType[]>([]);

  /* =========================
     CHECK ADMIN
  ========================= */

  useEffect(() => {
    checkAdminAndLoadDashboard();
  }, []);

  const checkAdminAndLoadDashboard = async () => {
    try {
      setLoading(true);

      // GET USER
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      // CHECK ROLE
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "admin") {
        router.push("/");
        return;
      }

      // LOAD DASHBOARD DATA
      await Promise.all([
        fetchStats(),
        fetchRecentOrders(),
        fetchActivities(),
      ]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     FETCH STATS
  ========================= */

  const fetchStats = async () => {
    try {
      // TOTAL ORDERS
      const { count: ordersCount } = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true });

      // TOTAL USERS
      const { count: usersCount } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      // TOTAL PRODUCTS
      const { count: productsCount } = await supabase
        .from("products")
        .select("*", { count: "exact", head: true });

      // TOTAL REVENUE
      const { data: revenueData } = await supabase
        .from("orders")
        .select("total_amount")
        .eq("payment_status", "Paid");

      const totalRevenue =
        revenueData?.reduce(
          (sum, item) => sum + Number(item.total_amount || 0),
          0
        ) || 0;

      setStats({
        revenue: totalRevenue,
        orders: ordersCount || 0,
        users: usersCount || 0,
        products: productsCount || 0,
      });
    } catch (error) {
      console.log(error);
    }
  };

  /* =========================
     FETCH RECENT ORDERS
  ========================= */

  const fetchRecentOrders = async () => {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*");

      console.log("ORDERS DATA:", data);
      console.log("ORDERS ERROR:", error);

      if (error) throw error;

      setRecentOrders(data || []);
    } catch (error) {
      console.log("FETCH ORDER ERROR:", error);
    }
  };

  /* =========================
     FETCH ACTIVITIES
  ========================= */

  const fetchActivities = async () => {
    try {
      const { data, error } = await supabase
        .from("activities")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) throw error;

      setActivities(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="h-[70vh] flex items-center justify-center">
          <Loader2 className="animate-spin" size={40} />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-gray-900">
              Dashboard
            </h1>

            <p className="text-gray-500 text-sm">
              Welcome back !!! Here&apos;s what&apos;s happening today.
            </p>
          </div>

          <button className="bg-black text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition">
            Generate Report
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Revenue"
            value={`₹${stats.revenue.toLocaleString()}`}
            icon={IndianRupee}
            change="+12.5%"
            positive
          />

          <StatCard
            title="Orders"
            value={stats.orders}
            icon={ShoppingCart}
            change="+8.2%"
            positive
          />

          <StatCard
            title="Users"
            value={stats.users}
            icon={Users}
            change="+3.1%"
            positive
          />

          <StatCard
            title="Products"
            value={stats.products}
            icon={Package}
            change="-2.4%"
            positive={false}
          />
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* RECENT ORDERS */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Recent Orders</h2>

              <button
                onClick={() => router.push("/admin/orders")}
                className="text-sm text-blue-600 font-medium"
              >
                View All
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                No orders found
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between border-b pb-3 last:border-none"
                  >
                    <div>
                      <p className="font-semibold text-sm">
                        #{order.id.slice(0, 8)}
                      </p>

                      <p className="text-xs text-gray-500">
                        {order.user_name || "Customer"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold text-sm">
                        ₹{Number(order.total_amount).toLocaleString()}
                      </p>

                      <span
                        className={`text-xs px-2 py-1 rounded-full ${order.payment_status === "Paid"
                            ? "bg-green-100 text-green-600"
                            : order.payment_status === "Pending"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-red-100 text-red-600"
                          }`}
                      >
                        {order.payment_status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ACTIVITY */}
          <div className="bg-white rounded-2xl shadow-sm border p-6">
            <h2 className="text-lg font-bold mb-4">
              Recent Activity
            </h2>

            {activities.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                No activities found
              </div>
            ) : (
              <div className="space-y-4 text-sm text-gray-600">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="border-b pb-3 last:border-none"
                  >
                    <p>{activity.message}</p>

                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(activity.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}