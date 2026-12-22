import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  // Pin the workspace/tracing root to this project. Without this, Turbopack
  // infers C:\Users\Santosh as the root (stray package-lock.json there) and
  // can skip registering routes such as /dashboard.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "via.placeholder.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      // covers any other https image URLs stored in the database
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
