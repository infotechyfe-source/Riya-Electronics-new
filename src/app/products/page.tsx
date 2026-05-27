"use client";

import {
  useState,
  useMemo,
  useEffect,
  Suspense,
} from "react";

import { useSearchParams } from "next/navigation";

import { supabase } from "@/lib/supabaseClient";

import ProductCard from "../../components/ProductCard";

import {
  Search,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

/* =========================
   INNER CONTENT COMPONENT
========================= */

function ProductsContent() {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] =
    useState("All");

  const [allProducts, setAllProducts] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  /* =========================
     CATEGORY FROM URL
  ========================= */

  useEffect(() => {
    const cat =
      searchParams.get("category");

    if (cat) {
      const formatted = cat
        .split("-")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() +
            word.slice(1)
        )
        .join(" ");

      setCategory(formatted);
    } else {
      setCategory("All");
    }
  }, [searchParams]);

  /* =========================
     FETCH PRODUCTS
  ========================= */

  useEffect(() => {
    const fetchProducts =
      async () => {
        try {
          setLoading(true);

          const {
            data,
            error,
          } = await supabase
            .from("products")
            .select("*")
            .eq("status", "active");

          if (error) throw error;

          setAllProducts(data || []);
        } catch (err: any) {
          console.error(
            "Error fetching products:",
            err.message
          );
        } finally {
          setLoading(false);
        }
      };

    fetchProducts();
  }, []);

  /* =========================
     FILTER PRODUCTS
  ========================= */

  const filtered = useMemo(() => {
    let result = [...allProducts];

    // Search
    if (search.trim()) {
      result = result.filter(
        (p) =>
          p.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          p.brand
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }

    // Category
    if (category !== "All") {
      result = result.filter(
        (p) =>
          p.category
            ?.toLowerCase()
            .replace(/\s+/g, "-") ===
          category
            .toLowerCase()
            .replace(/\s+/g, "-")
      );
    }

    // Sorting
    if (sort === "low") {
      result.sort(
        (a, b) =>
          Number(a.price) -
          Number(b.price)
      );
    }

    if (sort === "high") {
      result.sort(
        (a, b) =>
          Number(b.price) -
          Number(a.price)
      );
    }

    if (sort === "rating") {
      result.sort(
        (a, b) =>
          Number(b.rating || 0) -
          Number(a.rating || 0)
      );
    }

    return result;
  }, [
    search,
    category,
    sort,
    allProducts,
  ]);

  /* =========================
     CATEGORIES
  ========================= */

  const categories = [
    "All",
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

  /* =========================
     CLEAR FILTERS
  ========================= */

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("");

    window.history.pushState(
      {},
      "",
      "/products"
    );
  };

  /* =========================
     LOADING UI
  ========================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-4 md:px-8 py-10 animate-pulse">
        <div className="max-w-7xl mx-auto mb-10">
          <div className="h-8 w-56 bg-gray-200 rounded mb-4" />

          <div className="h-4 w-80 bg-gray-100 rounded" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map(
            (_, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="h-64 bg-gray-200" />

                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />

                  <div className="h-4 bg-gray-100 rounded w-1/2" />

                  <div className="h-3 bg-gray-100 rounded w-1/3 mt-2" />

                  <div className="h-6 bg-gray-300 rounded w-24 mt-4" />

                  <div className="h-10 bg-gray-200 rounded-xl mt-6" />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  /* =========================
     MAIN PAGE
  ========================= */

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      <div className="max-w-7xl mx-auto p-4 md:px-6">

        {/* HERO */}
        <div className="relative overflow-hidden rounded-xl mb-10">
          <img
            src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=1600"
            alt="Products Banner"
            className="w-full h-[260px] md:h-[320px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 text-white">
            <h1 className="text-3xl md:text-5xl font-black leading-tight">
              Upgrade Your <br />

              <span className="text-[#ffbf00]">
                Home Electronics
              </span>
            </h1>

            <p className="mt-3 text-sm md:text-base text-gray-200 max-w-lg">
              Discover premium appliances,
              modern designs, and smart
              living solutions.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* SIDEBAR */}
          <aside className="w-full lg:w-64 space-y-6 lg:sticky lg:top-40 self-start h-fit">
            <div className="bg-white p-6 rounded-2xl shadow-sm border">

              <div className="flex justify-between mb-6">
                <span className="font-bold flex gap-2">
                  <SlidersHorizontal size={18} />
                  Filters
                </span>

                {(category !== "All" ||
                  sort ||
                  search) && (
                  <button
                    onClick={
                      clearFilters
                    }
                  >
                    <RotateCcw
                      size={16}
                    />
                  </button>
                )}
              </div>

              {/* CATEGORY */}
              <div className="mb-6">
                <h3 className="text-xs text-gray-400 mb-3">
                  Category
                </h3>

                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      const slug =
                        c
                          .toLowerCase()
                          .replace(
                            /\s+/g,
                            "-"
                          );

                      if (c === "All") {
                        window.history.pushState(
                          {},
                          "",
                          "/products"
                        );
                      } else {
                        window.history.pushState(
                          {},
                          "",
                          `/products?category=${slug}`
                        );
                      }

                      setCategory(c);
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-lg mb-2 transition ${
                      category === c
                        ? "bg-black text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* SORT */}
              <select
                value={sort}
                onChange={(e) =>
                  setSort(
                    e.target.value
                  )
                }
                className="w-full p-2 bg-gray-100 rounded-lg outline-none"
              >
                <option value="">
                  Default
                </option>

                <option value="low">
                  Low → High
                </option>

                <option value="high">
                  High → Low
                </option>

                <option value="rating">
                  Top Rated
                </option>
              </select>
            </div>
          </aside>

          {/* MAIN */}
          <main className="flex-1">

            {/* SEARCH */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">

              <div className="relative w-full md:w-2/3">
                <Search className="absolute left-3 top-3 text-gray-400" />

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                  placeholder="Search products..."
                  className="w-full pl-10 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <p className="text-gray-500 text-sm">
                Showing{" "}
                {filtered.length}{" "}
                products
              </p>
            </div>

            {/* PRODUCTS */}
            {allProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">
                  No products found
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p>
                  No matches found
                </p>

                <button
                  onClick={
                    clearFilters
                  }
                  className="text-blue-600 mt-3"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    id={p.id}
                    image={p.image}
                    name={p.name}
                    price={Number(
                      p.price
                    )}
                    brand={p.brand}
                    category={
                      p.category
                    }
                    features={
                      p.features || []
                    }
                    badge={p.badge}
                    rating={
                      p.rating || 4.5
                    }
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}