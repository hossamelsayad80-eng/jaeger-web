import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/**",
      },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "www.jaegerlongevity.com" },
    ],
  },
  reactStrictMode: true,
  async headers() {
    const noIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/coach/:path*", headers: noIndex },
      { source: "/api/coach/:path*", headers: noIndex },
      ...(process.env.VERCEL_ENV === "preview" ? [{ source: "/:path*", headers: noIndex }] : []),
    ];
  },
};

export default nextConfig;
