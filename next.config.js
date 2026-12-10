/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
  // Internal tool (admin, closer dashboard, parent signing links): keep every page out of
  // search results. Crawling stays allowed so search engines can see this header and drop
  // pages already indexed. Same header as app.studycore.net.
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

module.exports = nextConfig;
