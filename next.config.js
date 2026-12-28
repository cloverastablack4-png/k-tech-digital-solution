/** @type {import('next').NextConfig} */
const nextConfig = {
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
