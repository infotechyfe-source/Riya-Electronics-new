"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Loader2,
  Zap,
  Truck,
  CreditCard,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";

import { supabase } from "@/lib/supabaseClient";

const iconOptions = [
  {
    label: "UPI / Offer",
    value: "zap",
    icon: Zap,
  },
  {
    label: "Delivery",
    value: "truck",
    icon: Truck,
  },
  {
    label: "Credit Card / EMI",
    value: "creditcard",
    icon: CreditCard,
  },
  {
    label: "Warranty",
    value: "shield",
    icon: ShieldCheck,
  },
  {
    label: "Return",
    value: "return",
    icon: RotateCcw,
  },
];

const iconMap: any = {
  zap: Zap,
  truck: Truck,
  creditcard: CreditCard,
  shield: ShieldCheck,
  return: RotateCcw,
};

export default function AdminOffersPage() {
  const [offers, setOffers] = useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [creating, setCreating] =
    useState(false);

  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [formData, setFormData] =
    useState({
      title: "",
      type: "upi",
      icon: "zap",
      is_active: true,
    });

  /* =========================
     FETCH OFFERS
  ========================= */

  const fetchOffers = async () => {
    try {
      setLoading(true);

      const { data, error } =
        await supabase
          .from("offers")
          .select("*")
          .order("created_at", {
            ascending: false,
          });

      if (error) throw error;

      setOffers(data || []);
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  /* =========================
     CREATE OFFER
  ========================= */

  const handleCreateOffer = async (
    e: any
  ) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return alert("Enter offer title");
    }

    try {
      setCreating(true);

      const { error } =
        await supabase
          .from("offers")
          .insert([
            {
              title:
                formData.title,
              type: formData.type,
              icon: formData.icon,
              is_active:
                formData.is_active,
            },
          ]);

      if (error) throw error;

      setFormData({
        title: "",
        type: "upi",
        icon: "zap",
        is_active: true,
      });

      fetchOffers();
    } catch (err: any) {
      console.error(err.message);
      alert(err.message);
    } finally {
      setCreating(false);
    }
  };

  /* =========================
     DELETE OFFER
  ========================= */

  const handleDeleteOffer = async (
    id: string
  ) => {
    const confirmDelete =
      confirm(
        "Delete this offer?"
      );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const { error } =
        await supabase
          .from("offers")
          .delete()
          .eq("id", id);

      if (error) throw error;

      setOffers((prev) =>
        prev.filter(
          (item) => item.id !== id
        )
      );
    } catch (err: any) {
      console.error(err.message);
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  /* =========================
     TOGGLE ACTIVE
  ========================= */

  const handleToggleStatus = async (
    offer: any
  ) => {
    try {
      const { error } =
        await supabase
          .from("offers")
          .update({
            is_active:
              !offer.is_active,
          })
          .eq("id", offer.id);

      if (error) throw error;

      setOffers((prev) =>
        prev.map((item) =>
          item.id === offer.id
            ? {
                ...item,
                is_active:
                  !item.is_active,
              }
            : item
        )
      );
    } catch (err: any) {
      console.error(err.message);
    }
  };

  return (
    <AdminLayout>  <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-black">
              Offers Management
            </h1>

            <p className="text-gray-500 mt-2 text-sm md:text-base">
              Create and manage ecommerce offers
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[400px_1fr] gap-6">

          {/* CREATE FORM */}
          <div className="bg-white rounded-3xl border p-5 h-fit sticky top-6">

            <h2 className="text-xl font-bold mb-5">
              Create Offer
            </h2>

            <form
              onSubmit={
                handleCreateOffer
              }
              className="space-y-4"
            >

              {/* TITLE */}
              <div>
                <label className="text-sm font-semibold block mb-2">
                  Offer Title
                </label>

                <input
                  type="text"
                  placeholder="10% Instant Discount on UPI"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title:
                        e.target.value,
                    })
                  }
                  className="w-full h-12 rounded-xl border px-4 outline-none focus:border-black"
                />
              </div>

              {/* TYPE */}
              <div>
                <label className="text-sm font-semibold block mb-2">
                  Offer Type
                </label>

                <input
                  type="text"
                  placeholder="upi"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type:
                        e.target.value,
                    })
                  }
                  className="w-full h-12 rounded-xl border px-4 outline-none focus:border-black"
                />
              </div>

              {/* ICON */}
              <div>
                <label className="text-sm font-semibold block mb-2">
                  Select Icon
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {iconOptions.map(
                    (item) => {
                      const Icon =
                        item.icon;

                      return (
                        <button
                          type="button"
                          key={item.value}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              icon:
                                item.value,
                            })
                          }
                          className={`border rounded-2xl p-4 flex flex-col items-center gap-2 transition ${formData.icon ===
                            item.value
                            ? "border-black bg-black text-white"
                            : "hover:border-black"
                            }`}
                        >

                          <Icon size={22} />

                          <span className="text-xs font-semibold text-center">
                            {item.label}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* ACTIVE */}
              <div className="flex items-center justify-between border rounded-2xl p-4">

                <div>
                  <p className="font-semibold text-sm">
                    Active Offer
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Show this offer on products
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={
                    formData.is_active
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      is_active:
                        e.target.checked,
                    })
                  }
                  className="w-5 h-5"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={creating}
                className="w-full h-12 rounded-2xl bg-black text-white font-semibold flex items-center justify-center gap-2"
              >

                {creating ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Create Offer
                  </>
                )}
              </button>
            </form>
          </div>

          {/* OFFERS LIST */}
          <div>

            {loading ? (
              <div className="bg-white rounded-3xl border p-10 flex items-center justify-center">

                <Loader2 className="animate-spin" />
              </div>
            ) : offers.length === 0 ? (
              <div className="bg-white rounded-3xl border p-10 text-center">

                <h3 className="text-xl font-bold">
                  No Offers Found
                </h3>

                <p className="text-gray-500 mt-2">
                  Create your first offer
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

                {offers.map(
                  (offer) => {
                    const Icon =
                      iconMap[
                        offer.icon
                      ] || Zap;

                    return (
                      <div
                        key={offer.id}
                        className="bg-white rounded-3xl border p-5"
                      >

                        <div className="flex items-start justify-between gap-3">

                          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center shrink-0">

                            <Icon size={22} />
                          </div>

                          <button
                            onClick={() =>
                              handleDeleteOffer(
                                offer.id
                              )
                            }
                            className="w-10 h-10 rounded-xl border flex items-center justify-center hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition"
                          >

                            {deletingId ===
                            offer.id ? (
                              <Loader2
                                size={16}
                                className="animate-spin"
                              />
                            ) : (
                              <Trash2 size={16} />
                            )}
                          </button>
                        </div>

                        <h3 className="font-bold text-lg mt-5 leading-7">
                          {offer.title}
                        </h3>

                        <div className="mt-4 flex items-center justify-between">

                          <span className="text-xs font-semibold bg-gray-100 px-3 py-1 rounded-full uppercase">
                            {offer.type}
                          </span>

                          <button
                            onClick={() =>
                              handleToggleStatus(
                                offer
                              )
                            }
                            className={`text-xs font-semibold px-3 py-1 rounded-full transition ${offer.is_active
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                              }`}
                          >

                            {offer.is_active
                              ? "ACTIVE"
                              : "DISABLED"}
                          </button>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    </AdminLayout>
   
  );
}
