import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Production: serve on port 3000 (Hostinger VPS / Vercel)
  // standalone build bundles all dependencies into .next/standalone
  // Note: public folder + .next/static must be copied manually after build
  // (Already handled in package.json build script)
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  reactStrictMode: false,
  // Compress responses in production (Nginx also does this, but double compression is fine)
  compress: true,
  // Powered-by header hatao (security best practice)
  poweredByHeader: false,
  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
