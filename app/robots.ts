import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "@/lib/public-site";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/coach", "/api/coach"] },
    sitemap: SITE_URL + "/sitemap.xml" };
}
