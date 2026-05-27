"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Trash2,
  Star,
  Search,
  Filter,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";

export default function AdminReviewsPage() {
  const [reviews, setReviews] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [ratingFilter, setRatingFilter] =
    useState("all");

  const fetchReviews =
    async () => {
      try {
        setLoading(true);

        const { data, error } =
          await supabase
            .from("reviews")
            .select("*")
            .order(
              "created_at",
              {
                ascending: false,
              }
            );

        if (error) throw error;

        setReviews(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchReviews();
  }, []);

  /* =========================
     DELETE REVIEW
  ========================= */

  const handleDelete =
    async (id: string) => {
      const confirmDelete =
        confirm(
          "Delete this review?"
        );

      if (!confirmDelete)
        return;

      try {
        const { error } =
          await supabase
            .from("reviews")
            .delete()
            .eq("id", id);

        if (error) throw error;

        setReviews((prev) =>
          prev.filter(
            (item) =>
              item.id !== id
          )
        );
      } catch (err: any) {
        console.error(err);
        alert(
          err.message ||
          "Delete failed"
        );
      }
    };

  /* =========================
     FILTERED REVIEWS
  ========================= */

  const filteredReviews =
    reviews.filter((review) => {
      const matchesSearch =
        review.review
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        review.user_name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesRating =
        ratingFilter === "all"
          ? true
          : review.rating ===
          Number(
            ratingFilter
          );

      return (
        matchesSearch &&
        matchesRating
      );
    });

  /* =========================
     STATS
  ========================= */

  const totalReviews =
    reviews.length;

  const averageRating =
    reviews.length > 0
      ? (
        reviews.reduce(
          (acc, item) =>
            acc +
            item.rating,
          0
        ) / reviews.length
      ).toFixed(1)
      : "0";

  return (
    <AdminLayout><div className="min-h-screen bg-[#f5f5f7] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>
          <h1 className="text-3xl md:text-4xl font-black">
            Reviews Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer
            product reviews
          </p>
        </div>

        {/* STATS */}
        <div className="flex gap-4">

          <div className="bg-white rounded-2xl border px-5 py-4 min-w-[140px]">

            <p className="text-sm text-gray-500">
              Total Reviews
            </p>

            <h2 className="text-3xl font-black mt-1">
              {totalReviews}
            </h2>
          </div>

          <div className="bg-white rounded-2xl border px-5 py-4 min-w-[140px]">

            <p className="text-sm text-gray-500">
              Avg Rating
            </p>

            <div className="flex items-center gap-2 mt-1">

              <h2 className="text-3xl font-black">
                {averageRating}
              </h2>

              <Star
                size={22}
                className="text-yellow-400 fill-yellow-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="bg-white border rounded-3xl p-4 md:p-5 mb-6">

        <div className="flex flex-col md:flex-row gap-4">

          {/* SEARCH */}
          <div className="flex-1 relative">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search reviews..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full h-12 rounded-2xl border border-gray-200 pl-11 pr-4 outline-none focus:ring-4 focus:ring-black/5"
            />
          </div>

          {/* FILTER */}
          <div className="relative">

            <Filter
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={ratingFilter}
              onChange={(e) =>
                setRatingFilter(
                  e.target.value
                )
              }
              className="h-12 rounded-2xl border border-gray-200 pl-10 pr-8 bg-white outline-none"
            >
              <option value="all">
                All Ratings
              </option>

              <option value="5">
                5 Stars
              </option>

              <option value="4">
                4 Stars
              </option>

              <option value="3">
                3 Stars
              </option>

              <option value="2">
                2 Stars
              </option>

              <option value="1">
                1 Star
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* REVIEWS LIST */}
      <div className="space-y-5">

        {loading ? (
          <div className="bg-white rounded-3xl border p-10 text-center">
            Loading reviews...
          </div>
        ) : filteredReviews.length ===
          0 ? (
          <div className="bg-white rounded-3xl border p-14 text-center">

            <div className="text-6xl mb-4">
              ⭐
            </div>

            <h2 className="text-2xl font-bold">
              No Reviews Found
            </h2>

            <p className="text-gray-500 mt-2">
              No matching reviews
              available
            </p>
          </div>
        ) : (
          filteredReviews.map(
            (review) => (
              <div
                key={review.id}
                className="bg-white border rounded-3xl p-5 md:p-6 shadow-sm"
              >

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                  {/* LEFT */}
                  <div className="flex gap-4">

                    {/* AVATAR */}
                    <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-bold text-xl shrink-0">
                      {review.user_name?.[0]?.toUpperCase()}
                    </div>

                    {/* CONTENT */}
                    <div>

                      {/* TOP */}
                      <div className="flex flex-wrap items-center gap-3">

                        <h3 className="font-bold text-lg">
                          {
                            review.user_name?.split(
                              "@"
                            )[0]
                          }
                        </h3>

                        <div className="flex items-center gap-1 text-green-700 text-xs font-semibold bg-green-50 px-2 py-1 rounded-full">

                          <ShieldCheck
                            size={12}
                          />

                          Verified
                        </div>
                      </div>

                      {/* STARS */}
                      <div className="flex items-center gap-1 mt-3">

                        {[...Array(5)].map(
                          (
                            _,
                            i
                          ) => (
                            <Star
                              key={i}
                              size={16}
                              className={`${i <
                                review.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                                }`}
                            />
                          )
                        )}
                      </div>

                      {/* REVIEW */}
                      <p className="mt-4 text-gray-700 leading-7 max-w-3xl">
                        {
                          review.review
                        }
                      </p>

                      {/* DATE */}
                      <div className="flex items-center gap-2 mt-5 text-sm text-gray-500">

                        <CalendarDays
                          size={15}
                        />

                        {new Date(
                          review.created_at
                        ).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-3">

                    <button
                      onClick={() =>
                        handleDelete(
                          review.id
                        )
                      }
                      className="w-11 h-11 rounded-2xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition"
                    >
                      <Trash2
                        size={18}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )
          )
        )}
      </div>
    </div> </AdminLayout>
    
  );
}