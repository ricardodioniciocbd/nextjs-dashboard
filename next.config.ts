import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Reduce el tiempo de compilación
    optimizePackageImports: ['@heroicons/react'],
  },
  // Optimiza las imágenes
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
    ],
  },
};

export default nextConfig;
