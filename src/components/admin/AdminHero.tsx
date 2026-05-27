"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";

export default function AdminBannerManager() {
  const [images, setImages] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  // 📥 Fetch images from bucket
  const fetchImages = async () => {
    const { data, error } = await supabase.storage
      .from("hero-banners")
      .list("", { limit: 50 });

    if (error) {
      console.error(error);
      return;
    }

    // sort latest first
    const sorted = data.sort(
      (a: any, b: any) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    const urls = sorted.map((file: any) => {
      const { data } = supabase.storage
        .from("hero-banners")
        .getPublicUrl(file.name);

      return {
        name: file.name,
        url: data.publicUrl,
      };
    });

    setImages(urls);
  };

  // 📤 Upload image
  const handleUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("hero-banners")
      .upload(fileName, file);

    if (error) {
      console.error(error);
      alert("Upload failed");
    } else {
      alert("Uploaded successfully");
      fetchImages();
    }

    setUploading(false);
  };

  // ❌ Delete image
  const handleDelete = async (name: string) => {
    const confirmDelete = confirm("Delete this banner?");
    if (!confirmDelete) return;

    const { error } = await supabase.storage
      .from("hero-banners")
      .remove([name]);

    if (error) {
      console.error(error);
      alert("Delete failed");
    } else {
      fetchImages();
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Hero Banner Manager</h2>

      {/* Upload Box */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <input type="file" onChange={handleUpload} />
        {uploading && <p className="mt-2 text-sm">Uploading...</p>}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div
            key={img.name}
            className="bg-white rounded-xl shadow p-2 relative"
          >
            <div className="relative w-full h-40">
              <Image
                src={img.url}
                alt="banner"
                fill
                className="object-cover rounded"
              />
            </div>

            <button
              onClick={() => handleDelete(img.name)}
              className="mt-2 w-full bg-red-500 text-white py-1 rounded text-sm hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}