import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          }
        ]
      }
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: 'https://www.ideasphere.co.in/:path*',
        permanent: true,
      },
      // Routes from the previous site structure
      { source: '/services', destination: '/solutions', permanent: true },
      { source: '/products', destination: '/work', permanent: true },
      { source: '/impact', destination: '/work', permanent: true },
      // B2B and B2C marketing were merged into Growth Marketing
      { source: '/solutions/b2b-marketing', destination: '/solutions/growth-marketing', permanent: true },
      { source: '/solutions/b2c-marketing', destination: '/solutions/growth-marketing', permanent: true },
    ]
  }
};

export default nextConfig;
