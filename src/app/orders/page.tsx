"use client";

import { useState } from "react";
import { Package, Truck, CheckCircle } from "lucide-react";
import Link from "next/link";
// Dummy Orders Data
const ordersData = [
    {
        id: "ORD123",
        date: "10 April 2026",
        status: "Delivered",
        total: 82000,
        items: [
            { name: "iPhone 15", price: 80000 },
            { name: "Mouse", price: 2000 },
        ],
    },
    {
        id: "ORD124",
        date: "12 April 2026",
        status: "Shipped",
        total: 50000,
        items: [{ name: "Laptop", price: 50000 }],
    },
];

export default function OrdersPage() {
    const [orders] = useState(ordersData);

    const getStatusIcon = (status: string) => {
        if (status === "Delivered")
            return <CheckCircle className="text-green-500" />;
        if (status === "Shipped")
            return <Truck className="text-blue-500" />;
        return <Package className="text-yellow-500" />;
    };

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

            {/* Header */}
            <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

            {orders.length === 0 ? (
                <p className="text-gray-500">No orders yet</p>
            ) : (
                <div className="space-y-6">

                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition"
                        >
                            {/* 🔥 Top Row */}
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">

                                <div>
                                    <p className="text-sm text-gray-500">Order ID</p>
                                    <p className="font-semibold">{order.id}</p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Date</p>
                                    <p>{order.date}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    {getStatusIcon(order.status)}
                                    <span className="font-medium">{order.status}</span>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Total</p>
                                    <p className="font-bold">₹{order.total}</p>
                                </div>
                            </div>

                            {/* 🔥 Items */}
                            <div className="border-t pt-4 space-y-3">
                                {order.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex justify-between items-center"
                                    >
                                        <p>{item.name}</p>
                                        <p className="text-gray-600">₹{item.price}</p>
                                    </div>
                                ))}
                            </div>

                            {/* 🔥 Actions */}
                            <div className="mt-4 flex gap-4">
                                <Link href={`/orders/${order.id}`}>
                                    <button className="px-4 py-2 bg-black text-white rounded-lg">
                                        View Details
                                    </button>
                                </Link>

                                {order.status !== "Delivered" && (
                                    <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50">
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
}