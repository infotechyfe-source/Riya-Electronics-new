"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Star,
  ThumbsUp,
  ShieldCheck,
  Send,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";

interface ReviewsSectionProps {
  productId: string;
}

export default function ReviewsSection({
  productId,
}: ReviewsSectionProps) {
  const [reviews, setReviews] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [rating, setRating] =
    useState(5);

  const [reviewText, setReviewText] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  const [hoveredStar, setHoveredStar] =
    useState(0);

  /* =========================
     FETCH REVIEWS
  ========================= */

  const fetchReviews =
    async () => {
      try {
        setLoading(true);

        const { data, error } =
          await supabase
            .from("reviews")
            .select("*")
            .eq(
              "product_id",
              productId
            )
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
  }, [productId]);

  /* =========================
     STATS
  ========================= */

  const averageRating =
    useMemo(() => {
      if (!reviews.length) return 0;

      const total =
        reviews.reduce(
          (acc, item) =>
            acc + item.rating,
          0
        );

      return (
        total / reviews.length
      ).toFixed(1);
    }, [reviews]);

  const ratingBreakdown =
    useMemo(() => {
      return [5, 4, 3, 2, 1].map(
        (star) => {
          const count =
            reviews.filter(
              (
                review
              ) =>
                review.rating ===
                star
            ).length;

          return {
            star,
            count,
            percentage:
              reviews.length > 0
                ? (
                  (count /
                    reviews.length) *
                  100
                ).toFixed(0)
                : 0,
          };
        }
      );
    }, [reviews]);

  /* =========================
     SUBMIT REVIEW
  ========================= */

  const handleSubmit =
    async () => {
      if (!reviewText.trim()) {
        alert(
          "Please write a review"
        );
        return;
      }

      try {
        setSubmitting(true);

        const {
          data: authData,
        } =
          await supabase.auth.getUser();

        const user =
          authData?.user;

        if (!user) {
          alert(
            "Please login first"
          );
          return;
        }

        const { error } =
          await supabase
            .from("reviews")
            .insert([
              {
                product_id:
                  productId,
                user_id: user.id,
                user_name:
                  user.email,
                rating,
                review:
                  reviewText,
              },
            ]);

        if (error) throw error;

        setReviewText("");
        setRating(5);

        fetchReviews();
      } catch (err: any) {
        console.error(err);
        alert(
          err.message ||
          "Failed to submit review"
        );
      } finally {
        setSubmitting(false);
      }
    };

  return (
    <div className="mt-10 bg-white border rounded-3xl overflow-hidden">

      {/* HEADER */}
      <div className="p-6 md:p-8 border-b">

        <div className="flex flex-col lg:flex-row gap-8 lg:items-center lg:justify-between">

          {/* LEFT */}
          <div>

            <h2 className="text-2xl md:text-3xl font-black">
              Ratings & Reviews
            </h2>

            <div className="flex items-center gap-3 mt-4">

              <div className="text-5xl font-black">
                {averageRating}
              </div>

              <div>

                <div className="flex items-center gap-1">

                  {[...Array(5)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={`${i <
                          Math.round(
                            Number(
                              averageRating
                            )
                          )
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                          }`}
                      />
                    )
                  )}
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  Based on{" "}
                  {reviews.length}{" "}
                  reviews
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-full max-w-sm space-y-3">

            {ratingBreakdown.map(
              (item) => (
                <div
                  key={item.star}
                  className="flex items-center gap-3"
                >

                  <div className="flex items-center gap-1 w-10">
                    <span className="text-sm font-semibold">
                      {item.star}
                    </span>

                    <Star
                      size={14}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  </div>

                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">

                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{
                        width: `${item.percentage}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs text-gray-500 w-10 text-right">
                    {item.count}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* WRITE REVIEW */}
      <div className="p-6 md:p-8 border-b bg-[#fafafa]">

        <h3 className="text-lg font-bold">
          Write a Review
        </h3>

        {/* STARS */}
        <div className="flex items-center gap-2 mt-4">

          {[1, 2, 3, 4, 5].map(
            (star) => (
              <button
                key={star}
                onClick={() =>
                  setRating(star)
                }
                onMouseEnter={() =>
                  setHoveredStar(
                    star
                  )
                }
                onMouseLeave={() =>
                  setHoveredStar(0)
                }
              >
                <Star
                  size={28}
                  className={`transition ${star <=
                    (hoveredStar ||
                      rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                    }`}
                />
              </button>
            )
          )}
        </div>

        {/* TEXTAREA */}
        <textarea
          rows={5}
          placeholder="Share your experience with this product..."
          value={reviewText}
          onChange={(e) =>
            setReviewText(
              e.target.value
            )
          }
          className="w-full mt-5 rounded-2xl border border-gray-200 bg-white p-4 outline-none focus:ring-4 focus:ring-black/5"
        />

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="mt-5 h-12 px-6 rounded-2xl bg-black text-white font-semibold flex items-center gap-2 hover:bg-gray-900 transition"
        >
          <Send size={16} />

          {submitting
            ? "Submitting..."
            : "Submit Review"}
        </button>
      </div>

      {/* REVIEWS */}
      <div className="divide-y">

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading reviews...
          </div>
        ) : reviews.length ===
          0 ? (
          <div className="p-10 text-center">

            <div className="text-5xl mb-4">
              ⭐
            </div>

            <h3 className="text-xl font-bold">
              No Reviews Yet
            </h3>

            <p className="text-gray-500 mt-2">
              Be the first to review
              this product.
            </p>
          </div>
        ) : (
          reviews.map(
            (review) => (
              <div
                key={review.id}
                className="p-6 md:p-8"
              >

                <div className="flex items-start gap-4">

                  {/* AVATAR */}
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-black text-white flex items-center justify-center font-bold text-lg shrink-0">
                    {review.user_name?.[0]?.toUpperCase()}
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1">

                    {/* TOP */}
                    <div className="flex flex-wrap items-center gap-3">

                      <h4 className="font-bold">
                        {review.user_name?.split(
                          "@"
                        )[0]}
                      </h4>

                      <div className="flex items-center gap-1 text-green-700 text-xs font-semibold bg-green-50 px-2 py-1 rounded-full">

                        <ShieldCheck
                          size={12}
                        />

                        Verified
                        Purchase
                      </div>
                    </div>

                    {/* STARS */}
                    <div className="flex items-center gap-1 mt-2">

                      {[...Array(5)].map(
                        (_, i) => (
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

                      <span className="text-xs text-gray-500 ml-2">
                        {new Date(
                          review.created_at
                        ).toLocaleDateString()}
                      </span>
                    </div>

                    {/* REVIEW */}
                    <p className="mt-4 text-gray-700 leading-7">
                      {review.review}
                    </p>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-5 mt-5">

                      <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition">

                        <ThumbsUp
                          size={16}
                        />

                        Helpful
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}