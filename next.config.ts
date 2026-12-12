import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  outputFileTracingIncludes: {
    "/api/vault/file/\\[id\\]": ["./private-vault/**/*", "./public/articles/**/*"],
    "/api/vault/zip": ["./private-vault/**/*", "./public/articles/**/*"],
    "/api/vault/**/*": ["./private-vault/**/*", "./public/articles/**/*"],
  },
  async headers() {
    return [
      {
        source: "/articles/:path*.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: "inline" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
