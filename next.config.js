/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.medguide.com.br',
      },
      {
        protocol: 'https',
        hostname: '**.medguide.com.br',
      },
    ],
    unoptimized: false,
  },
};

module.exports = nextConfig;
