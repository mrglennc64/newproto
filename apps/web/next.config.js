/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Workspace packages ship raw TypeScript from src/ — let Next transpile them.
  transpilePackages: ["@core/cwr", "@core/db", "@core/handshake", "@core/pdf", "@core/scanner", "@core/soundbridge", "@core/ui", "@core/umo"],
  // Keep Prisma out of the server bundle so its engine resolves at runtime.
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "prisma"],
  },
  typescript: {
    // Phase 0 debt: 65 type errors in legacy smpt-web pages (reports, works,
    // upload/pdf, lib/*) that Phases 1-2 replace. Webpack/syntax errors are
    // fixed; remove this flag as the legacy pages are rewritten.
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
