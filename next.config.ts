import type { NextConfig } from 'next';

// The site is a static export served by GitHub Pages at www.andrewdurrant.com,
// so there is no server: images ship as-is and `next build` writes ./out.
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
