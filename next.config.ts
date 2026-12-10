import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['fonts.gstatic.com'], // Add any other domains you need
    unoptimized: true // Only if you're deploying statically
  },
  // The poison schedule tool moved to Farmasify.
  async redirects() {
    return [
      {
        source: "/poison-schedule",
        destination: "https://farmasify.com/tools/poison-schedule",
        permanent: true,
      },
    ];
  },
  eslint: {
    ignoreDuringBuilds: false, // Set to true if you want to bypass ESLint during builds
  },
};

export default nextConfig;
