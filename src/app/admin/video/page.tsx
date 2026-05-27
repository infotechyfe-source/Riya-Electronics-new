"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import Image from "next/image";
import { Upload, Trash2, Loader2, Eye, EyeOff, Video, ImageIcon, Plus, } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import toast from "react-hot-toast";
interface WatchBuyVideo {
    id: string;
    title: string;
    category: string;
    price: number;
    views: number;
    thumbnail: string;
    video_url: string;
    product_link: string;
    is_active: boolean;
    created_at: string;
}

export default function AdminWatchAndBuyPage() {
    const [videos, setVideos] = useState<
        WatchBuyVideo[]
    >([]);

    const [loading, setLoading] = useState(false);

    const [uploading, setUploading] =
        useState(false);

    // FORM
    const [title, setTitle] = useState("");

    const [category, setCategory] =
        useState("");

    const [price, setPrice] = useState("");

    const [productLink, setProductLink] =
        useState("");

    const [thumbnailFile, setThumbnailFile] =
        useState<File | null>(null);

    const [videoFile, setVideoFile] =
        useState<File | null>(null);

    // FETCH
    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("watch_and_buy")
                .select("*")
                .order("created_at", {
                    ascending: false,
                });

            if (error) throw error;

            setVideos(data || []);
        } catch (err) {
            console.error(err);

            toast.error("Failed to fetch videos");
        } finally {
            setLoading(false);
        }
    };

    // UPLOAD FILE
    const uploadFile = async (
        file: File,
        bucket: string
    ) => {
        const fileExt =
            file.name.split(".").pop();

        const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;

        const { error } = await supabase.storage
            .from(bucket)
            .upload(fileName, file);

        if (error) throw error;

        const { data } = supabase.storage
            .from(bucket)
            .getPublicUrl(fileName);

        return data.publicUrl;
    };

    // CREATE VIDEO
    const handleCreate = async () => {
        try {
            if (
                !title ||
                !category ||
                !price ||
                !thumbnailFile ||
                !videoFile
            ) {
                toast.error(
                    "Please fill all required fields"
                );

                return;
            }

            setUploading(true);

            // UPLOAD THUMBNAIL
            const thumbnailUrl =
                await uploadFile(
                    thumbnailFile,
                    "watch-buy-thumbnails"
                );

            // UPLOAD VIDEO
            const videoUrl = await uploadFile(
                videoFile,
                "watch-buy-videos"
            );

            // INSERT
            const { error } = await supabase
                .from("watch_and_buy")
                .insert([
                    {
                        title,
                        category,
                        price: Number(price),
                        thumbnail: thumbnailUrl,
                        video_url: videoUrl,
                        product_link: productLink,
                        views: 0,
                        is_active: true,
                    },
                ]);

            if (error) throw error;

            toast.success("Video uploaded");

            // RESET
            setTitle("");
            setCategory("");
            setPrice("");
            setProductLink("");

            setThumbnailFile(null);
            setVideoFile(null);

            fetchVideos();
        } catch (err: any) {
            console.error(err);

            toast.error(
                err.message || "Upload failed"
            );
        } finally {
            setUploading(false);
        }
    };

    // DELETE
    const handleDelete = async (
        id: string
    ) => {
        const confirmDelete = confirm(
            "Delete this video?"
        );

        if (!confirmDelete) return;

        try {
            const { error } = await supabase
                .from("watch_and_buy")
                .delete()
                .eq("id", id);

            if (error) throw error;

            toast.success("Video deleted");

            fetchVideos();
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    // TOGGLE ACTIVE
    const toggleActive = async (
        id: string,
        current: boolean
    ) => {
        try {
            const { error } = await supabase
                .from("watch_and_buy")
                .update({
                    is_active: !current,
                })
                .eq("id", id);

            if (error) throw error;

            fetchVideos();
        } catch (err) {
            toast.error("Update failed");
        }
    };

    return (
        <AdminLayout>  <div className="min-h-screen bg-[#f5f7fb] p-2">
            <div className="max-w-7xl mx-auto">
                {/* HEADER */}
                <div className="mb-10">


                    <h1 className="text-4xl font-black text-black">
                        Watch & Buy Management
                    </h1>
                </div>

                {/* FORM */}
                <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm p-6 md:p-8 mb-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">
                            <Plus size={22} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-black">
                                Upload New Video
                            </h2>

                            <p className="text-gray-500 text-sm">
                                Add reels for Watch & Buy
                            </p>
                        </div>
                    </div>

                    {/* GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* TITLE */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Product Title
                            </label>

                            <input
                                type="text"
                                placeholder="Luxury Ceiling Fan"
                                value={title}
                                onChange={(e) =>
                                    setTitle(e.target.value)
                                }
                                className="w-full h-14 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-4 focus:ring-black/5"
                            />
                        </div>

                        {/* CATEGORY */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Category
                            </label>

                            <input
                                type="text"
                                placeholder="Luxury Fan"
                                value={category}
                                onChange={(e) =>
                                    setCategory(e.target.value)
                                }
                                className="w-full h-14 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-4 focus:ring-black/5"
                            />
                        </div>

                        {/* PRICE */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Price
                            </label>

                            <input
                                type="number"
                                placeholder="7000"
                                value={price}
                                onChange={(e) =>
                                    setPrice(e.target.value)
                                }
                                className="w-full h-14 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-4 focus:ring-black/5"
                            />
                        </div>

                        {/* LINK */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Product Link
                            </label>

                            <input
                                type="text"
                                placeholder="/products/product-name"
                                value={productLink}
                                onChange={(e) =>
                                    setProductLink(
                                        e.target.value
                                    )
                                }
                                className="w-full h-14 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-4 focus:ring-black/5"
                            />
                        </div>

                        {/* THUMBNAIL */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Thumbnail Image
                            </label>

                            <label className="w-full h-36 rounded-3xl border-2 border-dashed border-gray-300 hover:border-black transition cursor-pointer flex flex-col items-center justify-center gap-3 bg-gray-50">
                                <ImageIcon size={28} />

                                <p className="text-sm font-medium">
                                    {thumbnailFile
                                        ? thumbnailFile.name
                                        : "Upload Thumbnail"}
                                </p>

                                <input
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={(e) =>
                                        setThumbnailFile(
                                            e.target.files?.[0] ||
                                            null
                                        )
                                    }
                                />
                            </label>
                        </div>

                        {/* VIDEO */}
                        <div>
                            <label className="text-sm font-semibold block mb-2">
                                Reel Video
                            </label>

                            <label className="w-full h-36 rounded-3xl border-2 border-dashed border-gray-300 hover:border-black transition cursor-pointer flex flex-col items-center justify-center gap-3 bg-gray-50">
                                <Video size={28} />

                                <p className="text-sm font-medium">
                                    {videoFile
                                        ? videoFile.name
                                        : "Upload Video"}
                                </p>

                                <input
                                    type="file"
                                    accept="video/*"
                                    hidden
                                    onChange={(e) =>
                                        setVideoFile(
                                            e.target.files?.[0] ||
                                            null
                                        )
                                    }
                                />
                            </label>
                        </div>
                    </div>

                    {/* BUTTON */}
                    <button
                        onClick={handleCreate}
                        disabled={uploading}
                        className="mt-8 h-14 px-8 rounded-2xl bg-black text-white font-semibold flex items-center justify-center gap-3 hover:scale-[1.02] transition-all duration-300"
                    >
                        {uploading ? (
                            <>
                                <Loader2 className="animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload size={20} />
                                Upload Video
                            </>
                        )}
                    </button>
                </div>

                {/* VIDEOS */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black">
                            Uploaded Videos
                        </h2>

                        <span className="text-sm text-gray-500">
                            {videos.length} videos
                        </span>
                    </div>

                    {/* LOADING */}
                    {loading && (
                        <div className="flex justify-center py-20">
                            <Loader2 className="animate-spin" />
                        </div>
                    )}

                    {/* EMPTY */}
                    {!loading && videos.length === 0 && (
                        <div className="bg-white rounded-3xl border border-dashed border-gray-300 py-20 text-center">
                            <h3 className="text-2xl font-bold mb-3">
                                No Videos Yet
                            </h3>

                            <p className="text-gray-500">
                                Upload your first reel video.
                            </p>
                        </div>
                    )}

                    {/* GRID */}
                    {!loading && videos.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {videos.map((video) => (
                                <div
                                    key={video.id}
                                    className="bg-white rounded-[32px] overflow-hidden border border-gray-200 shadow-sm"
                                >
                                    {/* THUMB */}
                                    <div className="relative aspect-[9/16] bg-black">
                                        <Image
                                            src={video.thumbnail}
                                            alt={video.title}
                                            fill
                                            className="object-cover"
                                        />

                                        {/* STATUS */}
                                        <div className="absolute top-4 left-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-bold ${video.is_active
                                                        ? "bg-green-500 text-white"
                                                        : "bg-red-500 text-white"
                                                    }`}
                                            >
                                                {video.is_active
                                                    ? "ACTIVE"
                                                    : "HIDDEN"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* CONTENT */}
                                    <div className="p-5">
                                        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">
                                            {video.category}
                                        </p>

                                        <h3 className="font-black text-lg leading-snug mb-3">
                                            {video.title}
                                        </h3>

                                        <div className="flex items-center justify-between mb-6">
                                            <p className="text-2xl font-black">
                                                ₹
                                                {video.price.toLocaleString()}
                                            </p>

                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Eye size={16} />
                                                {video.views}
                                            </div>
                                        </div>

                                        {/* ACTIONS */}
                                        <div className="flex gap-3">
                                            {/* TOGGLE */}
                                            <button
                                                onClick={() =>
                                                    toggleActive(
                                                        video.id,
                                                        video.is_active
                                                    )
                                                }
                                                className={`flex-1 h-12 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${video.is_active
                                                        ? "bg-black text-white"
                                                        : "bg-gray-100 text-black"
                                                    }`}
                                            >
                                                {video.is_active ? (
                                                    <>
                                                        <EyeOff size={18} />
                                                        Hide
                                                    </>
                                                ) : (
                                                    <>
                                                        <Eye size={18} />
                                                        Show
                                                    </>
                                                )}
                                            </button>

                                            {/* DELETE */}
                                            <button
                                                onClick={() =>
                                                    handleDelete(video.id)
                                                }
                                                className="w-12 h-12 rounded-2xl bg-red-500 text-white flex items-center justify-center hover:scale-105 transition-all duration-300"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div></AdminLayout>

    );
}