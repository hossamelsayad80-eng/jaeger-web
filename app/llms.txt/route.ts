import { SITE_URL, APP_STORE_URL, publicCatalogReady } from "@/lib/public-site";
export const dynamic = "force-dynamic";
export function GET() {
  const lines = ["# Jaeger Longevity", "", "> Stay Sharp. Stay Strong. General wellness and lifestyle support through Nutrition, Training and Focus.", "",
    "Jaeger does not provide medical diagnosis, treatment or medication management.",
    "Purchases are completed in the iOS app. Do not infer price, availability or suitability from outdated pages.", "", "## Public information",
    "- [Homepage](" + SITE_URL + "/)", "- [App Store](" + APP_STORE_URL + ")", "- [Contact](" + SITE_URL + "/contact)", "- [Privacy policy](" + SITE_URL + "/privacy)"];
  if (publicCatalogReady()) lines.push("- [Catalogue](" + SITE_URL + "/products)", "- [Read-only catalogue JSON](" + SITE_URL + "/api/public/catalog)", "- [Sitemap](" + SITE_URL + "/sitemap.xml)");
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
