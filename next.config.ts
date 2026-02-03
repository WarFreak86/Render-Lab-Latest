import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
    // Required for Cloudflare deployment - use unoptimized images
    // or configure Cloudflare Images
    unoptimized: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
