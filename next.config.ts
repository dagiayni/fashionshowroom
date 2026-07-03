import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow external images from Unsplash and placeholder services
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};

export default nextConfig;
