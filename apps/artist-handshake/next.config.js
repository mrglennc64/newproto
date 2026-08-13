/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Workspace packages ship raw TypeScript from src/ — let Next transpile them.
  transpilePackages: ["@core/db", "@core/handshake", "@core/pdf", "@core/ui"],
  // Keep Prisma out of the server bundle so its engine resolves at runtime.
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "prisma"],
  },
};

module.exports = nextConfig;
