import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents is left off: with it on, pages hung on Cloudflare (OpenNext 1.21) in our test.
  // Every page here is static anyway. Turn it back on when the adapter supports it.
  poweredByHeader: false,
  images: {
    // Serve images as they are. Keeps hosting portable (no host image service needed).
    unoptimized: true,
  },
};

export default nextConfig;