"use client";

import { useEffect, useState } from "react";

import AdminLayout from "@/components/admin/AdminLayout";
import { supabase } from "@/lib/supabaseClient";

import {
  Plus,
  Search,
  Trash2,
  X,
  Pencil,
  Package,
  Boxes,
  Star,
  Loader2,
} from "lucide-react";

const categories = [
  "Electric Stove",
  "Ceiling Air Fan",
  "Home Mandir",
  "Shower Set",
  "Wall Mounted Toilets",
  "Kitchen",
  "Jacuzzi",
  "Sofa Set",
  "Smart Toilets",
  "Vip Air Fan",
];

const initialForm = {
  name: "",
  price: "",
  category: "",
  brand: "",
  image: "",
  images: "[]",
  description: "",
  badge: "",
  status: "active",
  features: "",
  specifications: "{}",
  is_best_deal: false,
  count_in_stock: "10",
};

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const [editingProduct, setEditingProduct] = useState<any>(null);

  const [form, setForm] = useState<any>(initialForm);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const { data, error } =
        await supabase
          .from("products")
          .select("*")
          .order("created_at", {
            ascending: false,
          });

      if (error) throw error;

      setProducts(data || []);
    } catch (err) {
      console.error("FETCH ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setForm(initialForm);
    setOpen(true);
  };

  const handleEdit = (product: any) => {
    console.log("EDIT PRODUCT:", product);

    setEditingProduct(product);

    setForm({
      name: product.name || "",
      price: product.price?.toString() || "",
      category: product.category || "",
      brand: product.brand || "",
      image: product.image || "",
      description: product.description || "",
      badge: product.badge || "",
      status: product.status || "active",
      is_best_deal: product.is_best_deal || false,
      count_in_stock: product.count_in_stock?.toString() || "0",

      // Clean mapping for features array to text lines
      features: Array.isArray(product.features)
        ? product.features.join("\n")
        : "",

      // Stringifies safely even if field returns null
      specifications: product.specifications
        ? JSON.stringify(product.specifications, null, 2)
        : "{}",

      // Stringifies natively stored array safely
      images: Array.isArray(product.images)
        ? JSON.stringify(product.images, null, 2)
        : "[]",
    });

    setOpen(true);
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      let parsedImages = [];
      let parsedSpecifications = {};

      try {
        parsedImages = form.images ? JSON.parse(form.images) : [];
      } catch {
        alert("Invalid Images JSON format. Ensure it looks like [\"/url.jpg\"]");
        setSaving(false);
        return;
      }

      try {
        parsedSpecifications = form.specifications ? JSON.parse(form.specifications) : {};
      } catch {
        alert("Invalid Specifications JSON format. Ensure it looks like {\"Key\": \"Value\"}");
        setSaving(false);
        return;
      }

      // Explicitly format the object structure exactly like your database layout
      const payload = {
        name: form.name.trim(),
        price: Number(form.price) || 0,
        category: form.category || "",
        brand: form.brand || "",
        image: form.image || "",
        description: form.description || "",
        badge: form.badge || "",
        status: form.status || "active",
        count_in_stock: Number(form.count_in_stock) || 0,
        is_best_deal: form.is_best_deal || false,
        features: form.features
          ? form.features.split("\n").map((f: string) => f.trim()).filter(Boolean)
          : [],
        specifications: parsedSpecifications,
        images: parsedImages,
        updated_at: new Date().toISOString(), // Matches Supabase's expected updated_at timestamp format
      };

      let responseData;
      let responseError;

      if (editingProduct && editingProduct.id) {
        // Enforce strong string parsing to ensure the UUID handles cleanly
        const targetId = String(editingProduct.id).trim();

        console.log("SENDING UPDATE FOR ID:", targetId);

        const { data, error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", targetId)
          .select();

        responseData = data;
        responseError = error;

        if (!error && (!data || data.length === 0)) {
          alert(`Database rejected update. Verify your RLS (Row Level Security) settings allow UPDATE actions for row: ${targetId}`);
          setSaving(false);
          return;
        }
      } else {
        const { data, error } = await supabase
          .from("products")
          .insert([payload])
          .select();

        responseData = data;
        responseError = error;
      }

      if (responseError) {
        throw responseError;
      }

      alert(`Product ${editingProduct ? "updated" : "created"} successfully`);
      await fetchProducts();
      setOpen(false);
      setForm(initialForm);
      setEditingProduct(null);
    } catch (err: any) {
      console.error("SAVE ERROR DETAILS:", err);
      alert(err.message || "An unexpected error occurred during save.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (
    id: string
  ) => {
    const confirmDelete = confirm(
      "Delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const { error } =
        await supabase
          .from("products")
          .delete()
          .eq("id", id);

      if (error) throw error;

      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  const totalProducts = products.length;

  const bestDeals = products.filter(
    (p) => p.is_best_deal
  ).length;

  const outOfStock =
    products.filter(
      (p) =>
        Number(p.count_in_stock || 0) <=
        0
    ).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black">
              Products
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your ecommerce
              products
            </p>
          </div>

          <button
            onClick={handleOpenCreate}
            className="h-12 px-5 rounded-2xl bg-black text-white font-semibold flex items-center gap-2"
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl border p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">
                  Total Products
                </p>

                <h2 className="text-3xl font-black mt-2">
                  {totalProducts}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center">
                <Package size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">
                  Best Deals
                </p>

                <h2 className="text-3xl font-black mt-2">
                  {bestDeals}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-yellow-400 flex items-center justify-center">
                <Star size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">
                  Out Of Stock
                </p>

                <h2 className="text-3xl font-black mt-2">
                  {outOfStock}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-red-500 text-white flex items-center justify-center">
                <Boxes size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-2xl border p-4 flex items-center gap-3">
          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 outline-none text-sm"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-3xl border overflow-hidden">
          {loading ? (
            <div className="p-14 flex justify-center">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      Product
                    </th>

                    <th className="px-4 py-4 text-left">
                      Category
                    </th>

                    <th className="px-4 py-4 text-left">
                      Price
                    </th>

                    <th className="px-4 py-4 text-left">
                      Stock
                    </th>

                    <th className="px-4 py-4 text-left">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              p.image ||
                              "/placeholder.png"
                            }
                            alt={p.name}
                            className="w-14 h-14 rounded-xl object-cover border"
                          />

                          <div>
                            <p className="font-bold">
                              {p.name}
                            </p>

                            <p className="text-sm text-gray-500">
                              {p.brand}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        {p.category}
                      </td>

                      <td className="px-4 py-4">
                        ₹{p.price}
                      </td>

                      <td className="px-4 py-4">
                        {
                          p.count_in_stock
                        }
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleEdit(p)
                            }
                            className="w-10 h-10 rounded-xl border flex items-center justify-center"
                          >
                            <Pencil
                              size={16}
                            />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                p.id
                              )
                            }
                            className="w-10 h-10 rounded-xl border flex items-center justify-center"
                          >
                            <Trash2
                              size={16}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* PREMIUM PRODUCT MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 md:p-6 transition-all duration-200">
          <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-gray-100 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">

            {/* MODAL HEADER */}
            <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between bg-gray-50/50">
              <div>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                  {editingProduct ? "⚡ Edit Product Details" : "✨ Create New Product"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {editingProduct ? `Modifying ID: ${editingProduct.id}` : "Fill out the fields to list a new item in your inventory"}
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-all duration-150 active:scale-95"
              >
                <X size={18} />
              </button>
            </div>

            {/* MODAL BODY (Two-Column Layout) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* COLUMN 1: PRIMARY INFORMATION */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Primary Specs</h3>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Product Name</label>
                    <input
                      type="text"
                      placeholder="e.g., 100% Electric Stove 2 Burner"
                      className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-400 font-medium"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Price (₹)</label>
                      <input
                        type="number"
                        placeholder="3000"
                        className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-medium"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Stock Count</label>
                      <input
                        type="number"
                        placeholder="10"
                        className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-medium"
                        value={form.count_in_stock}
                        onChange={(e) => setForm({ ...form, count_in_stock: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Category</label>
                      <select
                        className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-medium text-gray-800"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                      >
                        <option value="" className="text-gray-400">Select Category</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Brand</label>
                      <input
                        type="text"
                        placeholder="e.g., Riya Electronics"
                        className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-medium"
                        value={form.brand}
                        onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Hero Image URL</label>
                    <input
                      type="text"
                      placeholder="/images/stove2.jpeg"
                      className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-mono text-xs text-gray-600"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Marketing Badge</label>
                    <input
                      type="text"
                      placeholder="e.g., Best Sale, 10% OFF"
                      className="w-full h-11 rounded-xl border border-gray-200 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-medium"
                      value={form.badge}
                      onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    />
                  </div>
                </div>

                {/* COLUMN 2: TECHNICAL DATA & MEDIA STRINGS */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Extended Parameters</h3>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Product Description</label>
                    <textarea
                      placeholder="Provide a detailed item overview..."
                      className="w-full rounded-xl border border-gray-200 p-3.5 text-sm h-24 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-400 resize-none font-medium text-gray-700"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-bold text-gray-700">Key Features</label>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase">One entry per line</span>
                    </div>
                    <textarea
                      placeholder="Just Plug 🔌 And Start&#10;5 Years Warranty&#10;Energy Efficient"
                      className="w-full rounded-xl border border-gray-200 p-3.5 text-sm h-24 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-400 font-medium text-gray-700"
                      value={form.features}
                      onChange={(e) => setForm({ ...form, features: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Specifications (JSON Object)</label>
                      <textarea
                        placeholder='{"Color": "Black", "Burners": 2}'
                        className="w-full rounded-xl border border-gray-200 p-3 text-xs h-24 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-mono text-gray-600 bg-gray-50/50"
                        value={form.specifications}
                        onChange={(e) => setForm({ ...form, specifications: e.target.value })}
                      />
                      <p className="text-[10px] text-gray-400 mt-1 font-medium">Format: {"{\"Key\": \"Value\"}"}</p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Gallery Images (JSON Array)</label>
                      <textarea
                        placeholder='["/img1.jpg", "/img2.jpg"]'
                        className="w-full rounded-xl border border-gray-200 p-3 text-xs h-24 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all font-mono text-gray-600 bg-gray-50/50"
                        value={form.images}
                        onChange={(e) => setForm({ ...form, images: e.target.value })}
                      />
                      <p className="text-[10px] text-gray-400 mt-1 font-medium">Format: ["url1", "url2"]</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM FULL-WIDTH STRIP */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex flex-wrap gap-6 items-center justify-between">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      className="w-5 divide-y-2 h-5 rounded-md border-gray-300 text-black focus:ring-black cursor-pointer accent-black"
                      checked={form.is_best_deal}
                      onChange={(e) => setForm({ ...form, is_best_deal: e.target.checked })}
                    />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-gray-900 group-hover:text-black transition-colors block">
                      Promote to Best Deals
                    </span>
                    <span className="text-xs text-gray-400 block">
                      Checking this showcases the product in featured banners.
                    </span>
                  </div>
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Visibility Status:</span>
                  <select
                    className="h-9 text-xs rounded-lg border border-gray-200 bg-white px-2.5 font-bold text-gray-700 focus:outline-none focus:border-black"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="active">🟢 Active & Visible</option>
                    <option value="draft">🟡 Hidden (Draft)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="border-t border-gray-100 px-6 py-4 flex justify-end gap-3 bg-gray-50/50">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-11 px-5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-bold transition-all active:scale-98"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="h-11 px-6 rounded-xl bg-black hover:bg-gray-900 text-white text-sm font-bold flex items-center gap-2 transition-all active:scale-98 shadow-md disabled:opacity-50 disabled:pointer-events-none"
              >
                {saving ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : editingProduct ? (
                  "Save Product Changes"
                ) : (
                  "Publish Product"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}