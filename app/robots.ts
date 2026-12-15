import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "@/lib/public-site";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  // Search crawlers may retrieve public pages. No training-crawler policy change is made here.
  // robots.txt is not authentication; private routes remain protected separately.
  return { rules: { userAgent: "*", allow: "/", disallow: ["/coach", "/api/coach"] },
    sitemap: SITE_URL + "/sitemap.xml" };
}
