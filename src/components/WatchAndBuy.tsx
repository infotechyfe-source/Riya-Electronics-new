"use client";

import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import Image from "next/image";

import {
  X,
  Play,
  Eye,
  Heart,
  Volume2,
  VolumeX,
  ShoppingBag,
  Loader2,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import { supabase } from "@/lib/supabaseClient";

interface VideoItem {
  id: string;
  title: string;
  price: number;
  views: number;
  thumbnail: string;
  video_url: string;
  category: string;
  product_link?: string;
  is_active?: boolean;
}

export default function WatchAndBuy() {
  const [videos, setVideos] = useState<VideoItem[]>(
    []
  );

  const [loading, setLoading] = useState(true);

  const [isReelMode, setIsReelMode] =
    useState(false);

  const [muted, setMuted] = useState(true);

  const [likedVideos, setLikedVideos] =
    useState<string[]>([]);

  const videoRefs = useRef<
    (HTMLVideoElement | null)[]
  >([]);

  // FETCH VIDEOS FROM SUPABASE
  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("watch_and_buy")
        .select("*")
        .eq("is_active", true)
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      setVideos(data || []);
    } catch (err) {
      console.error("Video fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // AUTO PLAY
  useEffect(() => {
    if (!isReelMode) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video =
            entry.target as HTMLVideoElement;

          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.7,
      }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [isReelMode]);

  // BODY SCROLL
  useEffect(() => {
    if (isReelMode) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isReelMode]);

  // LIKE
  const toggleLike = (id: string) => {
    setLikedVideos((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* HEADER */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-gray-500 mb-3">
                Interactive Shopping
              </p>

              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-black">
                WATCH & BUY
              </h2>
            </div>

            {videos.length > 0 && (
              <button
                onClick={() => setIsReelMode(true)}
                className="hidden md:flex items-center gap-2 text-sm font-bold border border-black px-5 py-3 rounded-full hover:bg-black hover:text-white transition-all duration-300"
              >
                VIEW ALL
                <Play
                  size={15}
                  fill="currentColor"
                />
              </button>
            )}
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="animate-spin text-black" />
            </div>
          )}

          {/* EMPTY */}
          {!loading && videos.length === 0 && (
            <div className="py-24 text-center border border-dashed border-gray-300 rounded-3xl">
              <h3 className="text-2xl font-bold mb-3">
                No Videos Available
              </h3>

              <p className="text-gray-500">
                Admin has not uploaded videos yet.
              </p>
            </div>
          )}

          {/* VIDEOS */}
          {!loading && videos.length > 0 && (
            <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
              {videos.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  onClick={() =>
                    setIsReelMode(true)
                  }
                  className="min-w-[240px] md:min-w-[280px] cursor-pointer group"
                >
                  <div className="relative aspect-[9/16] rounded-[28px] overflow-hidden bg-black shadow-[0_10px_50px_rgba(0,0,0,0.12)]">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* PLAY */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border border-white/20 flex items-center justify-center"
                      >
                        <Play
                          className="text-white ml-1"
                          fill="white"
                          size={28}
                        />
                      </motion.div>
                    </div>

                    {/* CONTENT */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-gray-300">
                        {item.category}
                      </span>

                      <h3 className="text-sm font-bold mt-2 leading-snug line-clamp-2">
                        {item.title}
                      </h3>

                      <div className="flex items-center justify-between mt-4">
                        <p className="text-lg font-black">
                          ₹
                          {item.price.toLocaleString()}
                        </p>

                        <div className="flex items-center gap-1 text-xs text-gray-300">
                          <Eye size={14} />
                          {item.views}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* REELS MODAL */}
      <AnimatePresence>
        {isReelMode && videos.length > 0 && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[100]"
            />

            {/* CLOSE */}
            <button
              onClick={() => setIsReelMode(false)}
              className="fixed top-5 right-5 z-[120] w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white"
            >
              <X size={24} />
            </button>

            {/* SOUND */}
            <button
              onClick={() => setMuted(!muted)}
              className="fixed top-5 left-5 z-[120] w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white"
            >
              {muted ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>

            {/* REELS */}
            <div className="fixed inset-0 z-[110] overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
              {videos.map((video, index) => (
                <div
                  key={video.id}
                  className="relative h-screen w-full snap-start flex items-center justify-center bg-black"
                >
                  {/* VIDEO */}
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    src={video.video_url}
                    className="h-full w-full object-cover"
                    loop
                    muted={muted}
                    playsInline
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

                  {/* LEFT CONTENT */}
                  <div className="absolute bottom-8 left-5 right-24 text-white">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gray-300 mb-2">
                      {video.category}
                    </p>

                    <h2 className="text-xl md:text-2xl font-black leading-tight mb-3">
                      {video.title}
                    </h2>

                    <p className="text-2xl font-bold mb-5">
                      ₹
                      {video.price.toLocaleString()}
                    </p>

                    <a
                      href={
                        video.product_link || "#"
                      }
                      className="inline-flex h-12 px-6 rounded-full bg-white text-black font-semibold items-center gap-2 hover:scale-105 transition-all duration-300"
                    >
                      <ShoppingBag size={18} />
                      Shop Now
                    </a>
                  </div>

                  {/* RIGHT ACTIONS */}
                  <div className="absolute right-4 bottom-8 flex flex-col items-center gap-6 text-white">
                    {/* LIKE */}
                    <button
                      onClick={() =>
                        toggleLike(video.id)
                      }
                      className="flex flex-col items-center gap-2"
                    >
                      <motion.div
                        whileTap={{ scale: 0.8 }}
                        className={`w-14 h-14 rounded-full backdrop-blur-xl border flex items-center justify-center transition-all duration-300 ${
                          likedVideos.includes(
                            video.id
                          )
                            ? "bg-red-500 border-red-500"
                            : "bg-white/10 border-white/10"
                        }`}
                      >
                        <Heart
                          size={24}
                          fill={
                            likedVideos.includes(
                              video.id
                            )
                              ? "white"
                              : "transparent"
                          }
                        />
                      </motion.div>

                      <span className="text-xs">
                        Like
                      </span>
                    </button>

                    {/* VIEWS */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                        <Eye size={24} />
                      </div>

                      <span className="text-xs">
                        {video.views}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}