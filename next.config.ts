import type { NextConfig } from 'next';

import { svgRules } from './config/svgRules';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'X-Requested-With, content-type',
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'logo.clearbit.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
      {
        protocol: 'https',
        hostname: 'bluegeko.com',
      },
      {
        protocol: 'https',
        hostname: 'example.com',
      },
      {
        protocol: 'https',
        hostname: 'middleware.wigi.dev',
      },
      {
        protocol: 'https',
        hostname: 'robohash.org',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
      },
    ],
  },
  turbopack: {
    rules: {
      // SVGs in any "icons" folder → React components (SVGR)
      // Uses advanced condition with RegExp to match any icons folder in src
      '*.svg': {
        condition: {
          path: /src\/(components\/.*\/icons\/|assets\/icons\/)/,
        },
        loaders: [
          {
            loader: '@svgr/webpack',
            options: { svgo: false },
          },
        ],
        as: '*.js',
      },
    },
  },
  webpack(config) {
    config.module.rules.push(...svgRules);
    return config;
  },
  compiler: {
    styledComponents: true,
    removeConsole: false,
  },
  // Target modern browsers to avoid unnecessary polyfills
  experimental: {
    optimizePackageImports: ['motion', 'styled-components', '@radix-ui/react-accordion'],
  },
  staticPageGenerationTimeout: 120, // 2 minutes for slow API responses during build
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
