/** @type {import('next').NextConfig} */
const SECURITY = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY },
      { source: '/:all*(webp|png|jpg|jpeg|svg|ico|woff2)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/login', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/institute', destination: '/institutes', permanent: true },
      { source: '/collaboration', destination: '/collaborations', permanent: true },
      // Staff portal lives on its own subdomain; /portal is a friendly entry point.
      { source: '/portal', destination: 'https://portal.ktechdigitalsolution.com', permanent: false },
      { source: '/portal/:path*', destination: 'https://portal.ktechdigitalsolution.com', permanent: false },
    ];
  },
};

module.exports = nextConfig;
