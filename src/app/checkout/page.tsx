"use client";

import { useCart } from "../../context/CartContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Truck,
  MapPin,
  ShieldCheck,
  BadgeCheck,
  Wallet,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { calculatePricing }
from "@/utils/pricing";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [payment, setPayment] = useState("cod");
  const [loading, setLoading] = useState(false);

  if (!mounted) return null;
const {
  deliveryFee,
  savings,
  tax,
  grandTotal,
} = calculatePricing(total);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // COD => 50% advance
  const advancePaid =
    payment === "cod"
      ? Math.round(grandTotal * 0.5)
      : grandTotal;

  const balanceDue =
    grandTotal - advancePaid;

  const paymentStatus =
    payment === "cod"
      ? "partially_paid"
      : "paid";

  const orderStatus =
    payment === "cod"
      ? "pending_verification"
      : "processing";

  const format = (num: number) =>
    `₹${Number(num).toLocaleString("en-IN")}`;

  /* =========================
     PLACE ORDER
  ========================= */

  const handleOrder = async () => {
    if (
      !form.firstName ||
      !form.lastName ||
      !form.phone ||
      !form.email ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    if (!user) {
      alert("Please login first");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      setLoading(true);

      const orderPayload = {
        user_id: user.id,

        // CUSTOMER
        first_name: form.firstName,
        last_name: form.lastName,
        phone: form.phone,
        email: form.email,

        // ADDRESS
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,

        // ORDER
        items: cart,
        total_amount: grandTotal,
        advance_paid: advancePaid,
        balance_due: balanceDue,

        // PAYMENT
        payment_method: payment,
        payment_status: paymentStatus,

        // STATUS
        status: orderStatus,

        // DELIVERY PARTNER
        delivery_name: null,
        delivery_phone: null,

        // PAYMENT LINK
        show_pay_button: false,
      };

      const { data, error } = await supabase
        .from("orders")
        .insert([orderPayload])
        .select()
        .single();

      if (error) throw error;

      clearCart();

      router.push(`/orders/${data.id}`);
    } catch (err: any) {
      console.log(err);

      alert(
        err.message || "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* HEADER */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold">
              Secure Checkout
            </p>

            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
              Complete Your Order
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              {totalItems} item
              {totalItems !== 1 && "s"} in
              your cart
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-5 py-4 shadow-sm">
            <ShieldCheck
              className="text-green-600"
              size={22}
            />

            <div>
              <p className="text-sm font-semibold text-gray-900">
                100% Secure Payment
              </p>

              <p className="text-xs text-gray-500">
                SSL encrypted checkout
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-8 space-y-6">

            {/* ADDRESS */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b bg-gradient-to-r from-black to-gray-900 text-white">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <MapPin size={20} />
                  Shipping Address
                </h2>

                <p className="text-sm text-white/70 mt-1">
                  Enter your delivery
                  details
                </p>
              </div>

              <div className="p-6 grid md:grid-cols-2 gap-4">

                {/* FIRST NAME */}
                <input
                  type="text"
                  placeholder="First Name"
                  value={form.firstName}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      firstName:
                        e.target.value,
                    })
                  }
                />

                {/* LAST NAME */}
                <input
                  type="text"
                  placeholder="Last Name"
                  value={form.lastName}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      lastName:
                        e.target.value,
                    })
                  }
                />

                {/* PHONE */}
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={form.phone}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone:
                        e.target.value,
                    })
                  }
                />

                {/* EMAIL */}
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email:
                        e.target.value,
                    })
                  }
                />

                {/* CITY */}
                <input
                  type="text"
                  placeholder="City"
                  value={form.city}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      city:
                        e.target.value,
                    })
                  }
                />

                {/* STATE */}
                <input
                  type="text"
                  placeholder="State"
                  value={form.state}
                  className="border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      state:
                        e.target.value,
                    })
                  }
                />

                {/* PINCODE */}
                <input
                  type="text"
                  placeholder="Pincode"
                  value={form.pincode}
                  className="md:col-span-2 border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      pincode:
                        e.target.value,
                    })
                  }
                />

                {/* ADDRESS */}
                <textarea
                  placeholder="Full Address"
                  rows={5}
                  value={form.address}
                  className="md:col-span-2 border border-gray-200 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-black resize-none"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      address:
                        e.target.value,
                    })
                  }
                />
              </div>
            </div>

            {/* PAYMENT */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

              <div className="p-6 border-b">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Wallet size={20} />
                  Payment Method
                </h2>
              </div>

              <div className="p-6 space-y-4">

                {/* COD */}
                <label
                  className={`flex items-center justify-between border rounded-2xl p-5 cursor-pointer transition-all ${payment === "cod"
                      ? "border-black bg-black text-white"
                      : "border-gray-200 hover:border-black"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <Truck size={22} />

                    <div>
                      <p className="font-semibold">
                        Cash on Delivery
                      </p>

                      <p
                        className={`text-sm ${payment === "cod"
                            ? "text-white/70"
                            : "text-gray-500"
                          }`}
                      >
                        Pay 50% now &
                        remaining after
                        delivery
                      </p>
                    </div>
                  </div>

                  <input
                    type="radio"
                    checked={
                      payment === "cod"
                    }
                    onChange={() =>
                      setPayment("cod")
                    }
                  />
                </label>

                {/* ONLINE */}
                <label
                  className={`flex items-center justify-between border rounded-2xl p-5 cursor-pointer transition-all ${payment === "prepaid"
                      ? "border-black bg-black text-white"
                      : "border-gray-200 hover:border-black"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <CreditCard size={22} />

                    <div>
                      <p className="font-semibold">
                        UPI / Credit Card
                      </p>

                      <p
                        className={`text-sm ${payment ===
                            "prepaid"
                            ? "text-white/70"
                            : "text-gray-500"
                          }`}
                      >
                        Pay full amount
                        online
                      </p>
                    </div>
                  </div>

                  <input
                    type="radio"
                    checked={
                      payment ===
                      "prepaid"
                    }
                    onChange={() =>
                      setPayment(
                        "prepaid"
                      )
                    }
                  />
                </label>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

              <div className="p-6 border-b">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <BadgeCheck size={20} />
                  Order Items
                </h2>
              </div>

              <div className="divide-y">
                {cart.map((item, i) => (
                  <div
                    key={i}
                    className="p-5 flex gap-4 items-center"
                  >
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 border flex-shrink-0">
                      <Image
                        src={
                          item.image ||
                          "/placeholder.png"
                        }
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 line-clamp-2">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Quantity:{" "}
                        {item.quantity}
                      </p>

                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-xl font-black text-black">
                          {format(
                            item.price *
                            item.quantity
                          )}
                        </span>
                      </div>
                    </div>

                    <CheckCircle2
                      size={20}
                      className="text-green-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-4">

            <div className="sticky top-6 bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">

              {/* TOP */}
              <div className="bg-black text-white p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60 font-semibold">
                  Order Summary
                </p>

                <h2 className="text-3xl font-black mt-2">
                  {format(grandTotal)}
                </h2>

                <p className="text-sm text-white/60 mt-1">
                  Inclusive of taxes
                </p>
              </div>

              {/* BODY */}
              <div className="p-6">

                <div className="space-y-4 border-b pb-6">

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-semibold">
                      {format(total)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Delivery Fee
                    </span>

                    <span className="font-semibold">
                      {format(
                        deliveryFee
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Tax (15%)
                    </span>

                    <span className="font-semibold">
                      {format(
                        tax
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-green-600">
                    <span>Savings</span>

                    <span className="font-bold">
                      -
                      {format(
                        savings
                      )}
                    </span>
                  </div>
                </div>

                {/* PAYMENT INFO */}
                <div className="py-6 border-b space-y-3">

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-600">
                      Advance Payment
                    </span>

                    <span className="font-black text-green-600">
                      {format(
                        advancePaid
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-600">
                      Remaining Due
                    </span>

                    <span className="font-black text-red-500">
                      {format(
                        balanceDue
                      )}
                    </span>
                  </div>
                </div>

                {/* TOTAL */}
                <div className="py-6 flex items-center justify-between">
                  <span className="text-lg font-bold">
                    Pay Now
                  </span>

                  <span className="text-3xl font-black">
                    {format(
                      advancePaid
                    )}
                  </span>
                </div>

                {/* BUTTON */}
                <button
                  onClick={handleOrder}
                  disabled={
                    loading ||
                    cart.length === 0
                  }
                  className="w-full bg-black hover:bg-gray-900 text-white rounded-2xl py-5 font-bold text-sm tracking-wide uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {payment === "cod"
                        ? `Pay ${format(
                          advancePaid
                        )} & Place Order`
                        : `Pay ${format(
                          grandTotal
                        )}`
                      }
                    </>
                  )}
                </button>

                {/* FEATURES */}
                <div className="grid grid-cols-3 gap-4 mt-6 text-center">

                  <div className="bg-gray-50 rounded-2xl p-4">
                    <ShieldCheck
                      size={20}
                      className="mx-auto mb-2"
                    />

                    <p className="text-[11px] font-semibold text-gray-600">
                      Secure
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4">
                    <Truck
                      size={20}
                      className="mx-auto mb-2"
                    />

                    <p className="text-[11px] font-semibold text-gray-600">
                      Fast Delivery
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-4">
                    <BadgeCheck
                      size={20}
                      className="mx-auto mb-2"
                    />

                    <p className="text-[11px] font-semibold text-gray-600">
                      Trusted
                    </p>
                  </div>
                </div>

                {/* PAYMENT METHODS */}
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">
                    Accepted Payments
                  </p>

                  <div className="flex gap-3 flex-wrap">
                    <div className="border rounded-lg px-3 py-2 text-xs font-bold">
                      VISA
                    </div>

                    <div className="border rounded-lg px-3 py-2 text-xs font-bold">
                      UPI
                    </div>

                    <div className="border rounded-lg px-3 py-2 text-xs font-bold">
                      PAYTM
                    </div>

                    <div className="border rounded-lg px-3 py-2 text-xs font-bold">
                      COD
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}