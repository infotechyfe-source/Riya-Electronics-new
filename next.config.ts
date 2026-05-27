import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      // Unsplash images
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },

      // Avatar images
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        pathname: "/**",
      },

      // Supabase Storage (IMPORTANT FIX)
      {
        protocol: "https",
        hostname: "cejhgjklsjteeoopkdzr.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;