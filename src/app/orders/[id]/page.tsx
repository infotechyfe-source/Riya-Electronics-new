"use client";

import { use } from "react";
import { Truck, CheckCircle, Package } from "lucide-react";

// Dummy data
const orders = [
  {
    id: "ORD123",
    date: "10 April 2026",
    status: "Delivered",
    total: 82000,
    address: "Amit Dhillo, Haryana, India - 123456",
    payment: "Cash on Delivery",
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
    address: "Amit Dhillo, Haryana, India - 123456",
    payment: "UPI",
    items: [{ name: "Laptop", price: 50000 }],
  },
];

export default function OrderDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return <div className="p-10">Order not found</div>;
  }

  const getStatusStep = () => {
    if (order.status === "Delivered") return 3;
    if (order.status === "Shipped") return 2;
    return 1;
  };

  const step = getStatusStep();

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

      {/* 🔥 Header */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">
        <h1 className="text-2xl font-bold mb-2">Order Details</h1>
        <p className="text-gray-500">Order ID: {order.id}</p>
        <p className="text-gray-500">Date: {order.date}</p>
      </div>

      {/* 🔥 Tracking Timeline */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">
        <h2 className="font-semibold mb-4">Tracking</h2>

        <div className="flex justify-between items-center">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <Package className={step >= 1 ? "text-green-500" : "text-gray-300"} />
            <p className="text-sm">Ordered</p>
          </div>

          <div className="flex-1 h-1 bg-gray-200 mx-2 relative">
            <div
              className="h-1 bg-green-500 absolute top-0 left-0"
              style={{ width: step >= 2 ? "100%" : "0%" }}
            />
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <Truck className={step >= 2 ? "text-green-500" : "text-gray-300"} />
            <p className="text-sm">Shipped</p>
          </div>

          <div className="flex-1 h-1 bg-gray-200 mx-2 relative">
            <div
              className="h-1 bg-green-500 absolute top-0 left-0"
              style={{ width: step >= 3 ? "100%" : "0%" }}
            />
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <CheckCircle className={step >= 3 ? "text-green-500" : "text-gray-300"} />
            <p className="text-sm">Delivered</p>
          </div>
        </div>
      </div>

      {/* 🔥 Items */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">
        <h2 className="font-semibold mb-4">Items</h2>

        <div className="space-y-3">
          {order.items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between border-b pb-2"
            >
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 Address & Payment */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Shipping Address</h2>
          <p className="text-gray-600">{order.address}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Payment Method</h2>
          <p className="text-gray-600">{order.payment}</p>
        </div>

      </div>

      {/* 🔥 Total */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">
        <h2 className="font-semibold mb-2">Order Summary</h2>
        <p className="text-lg font-bold">Total: ₹{order.total}</p>
      </div>

      {/* 🔥 Actions */}
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800">
          Reorder
        </button>

        {order.status !== "Delivered" && (
          <button className="px-6 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-50">
            Cancel Order
          </button>
        )}
      </div>
    </div>
  );
}