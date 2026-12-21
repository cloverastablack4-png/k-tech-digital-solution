/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/institute', destination: '/institutes', permanent: true },
      { source: '/collaboration', destination: '/collaborations', permanent: true },
    ];
  },
};

module.exports = nextConfig;
