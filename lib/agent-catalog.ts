import { supabase } from "./supabase";
import { APP_STORE_URL, productUrl, publicCatalogReady } from "./public-site";

export interface PublicCatalogEntry {
  slug: string;
  name: string;
  description: string | null;
  price: number | null;
  currency: string | null;
  category: string | null;
  url: string;
  appStoreUrl: string;
}
const cleanText = (v: unknown): string | null => typeof v === "string" && v.trim() ? v.trim() : null;

// Only return explicitly public fields. The RPC must enforce publication status.
export function projectCatalog(rows: unknown): PublicCatalogEntry[] {
  if (!Array.isArray(rows)) throw new Error("Invalid public catalogue response");
  const entries: PublicCatalogEntry[] = [];
  const seen = new Set<string>();
  for (const item of rows) {
    if (!item || typeof item !== "object") throw new Error("Invalid catalogue row");
    const row = item as Record<string, unknown>;
    const slug = cleanText(row.slug);
    const name = cleanText(row.name);
    if (!slug || slug.length > 150 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !name || seen.has(slug)) {
      throw new Error("Invalid or duplicate catalogue slug/name");
    }
    seen.add(slug);
    const currency = typeof row.currency === "string" && /^[A-Z]{3}$/.test(row.currency) ? row.currency : null;
    const price = typeof row.price === "number" && Number.isFinite(row.price) && row.price >= 0 && currency ? row.price : null;
    entries.push({ slug, name, description: cleanText(row.description), price,
      currency: price === null ? null : currency, category: cleanText(row.category),
      url: productUrl(slug), appStoreUrl: APP_STORE_URL });
  }
  return entries;
}
export async function getAgentCatalog(): Promise<PublicCatalogEntry[]> {
  if (!publicCatalogReady()) throw new Error("Public catalogue not approved for publication");
  const { data, error } = await supabase().rpc("get_public_products");
  if (error) throw new Error("Public catalogue unavailable");
  return projectCatalog(data);
}
