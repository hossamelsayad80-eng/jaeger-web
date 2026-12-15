import type { MetadataRoute } from "next";
import { getAgentCatalog } from "@/lib/agent-catalog";
import { SITE_URL, isPreview, publicCatalogReady } from "@/lib/public-site";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPreview) return [];
  const pages = ["/", "/approach", "/contact", "/privacy", "/terms", "/delete-account"].map(path => ({ url: SITE_URL + path }));
  if (!publicCatalogReady()) return pages;
  try {
    const entries = await getAgentCatalog();
    return [...pages, { url: SITE_URL + "/products" }, ...entries.map(p => ({ url: p.url }))];
  } catch { return pages; }
}
