/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/stock',
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    webpackMemoryOptimizations: true,
    cpus: 1,
    workerThreads: false,
  },
};

module.exports = nextConfig;
