import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://shrieval-nonnotional-solomon.ngrok-free.dev/:path*',
      },
    ];
  },
};

export default nextConfig;
