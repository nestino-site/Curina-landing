import type { NextConfig } from "next";

const isDesktopExport = process.env.CURINA_DESKTOP_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isDesktopExport ? { output: "export" as const } : {}),
  images: {
    ...(isDesktopExport ? { unoptimized: true } : {}),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
