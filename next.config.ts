import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  enablePrerenderSourceMaps: false,
  experimental: { cpus: 2 },
}

export default nextConfig
