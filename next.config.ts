import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable the React Compiler — eliminates most manual useMemo/useCallback overhead
  reactCompiler: true,
  // Compress responses with gzip/brotli automatically
  compress: true,
  // Allow Supabase storage images to be optimized via next/image
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Cache static icon assets aggressively
  async headers() {
    return [
      {
        source: "/icons/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(manifest.webmanifest|sw.js)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
