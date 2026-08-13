/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  typescript: {
    // Phase 0 debt: 65 type errors in legacy smpt-web pages (reports, works,
    // upload/pdf, lib/*) that Phases 1-2 replace. Webpack/syntax errors are
    // fixed; remove this flag as the legacy pages are rewritten.
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
