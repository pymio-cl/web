import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';
import { imageHosts } from './image-hosts.config.mjs';

const extraDevOrigins = (process.env.ALLOWED_DEV_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  output: 'export',
  trailingSlash: true,
  productionBrowserSourceMaps: true,
  allowedDevOrigins: ['192.168.100.53', '192.168.100.*', '127.0.0.1', ...extraDevOrigins],
  distDir:
    process.env.DIST_DIR ||
    (phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next'),

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    unoptimized: true,
    remotePatterns: imageHosts,
    minimumCacheTTL: 60,
    qualities: [75, 85, 100],
  },
});

export default nextConfig;