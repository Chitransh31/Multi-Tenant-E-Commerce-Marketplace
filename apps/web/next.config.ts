import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/marketplace-media/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['@stripe/react-stripe-js'],
  },
};

export default nextConfig;
