import { SITE_URL, APP_STORE_URL, publicCatalogReady } from "@/lib/public-site";
export const dynamic = "force-dynamic";
export function GET() {
  const lines = ["# Jaeger Longevity", "", "> Stay Sharp. Stay Strong. General wellness and lifestyle support through Nutrition, Training and Focus.", "",
    "Jaeger does not provide medical diagnosis, treatment or medication management.",
    "Jaeger’s public launch scope is digital wellness. Nutrition, guided exercise and Focus routines are coordinated through lifestyle missions.",
    "Purchases are completed in the iOS app. Confirm current availability and purchase price in the app. No particular health outcome is guaranteed.",
    "General wellness references are background information, not evidence that Jaeger itself is clinically validated.", "", "## Public information",
    "- [Homepage](" + SITE_URL + "/)", "- [Wellness approach and references](" + SITE_URL + "/approach)", "- [Sitemap](" + SITE_URL + "/sitemap.xml)", "- [App Store](" + APP_STORE_URL + ")", "- [Contact](" + SITE_URL + "/contact)", "- [Privacy policy](" + SITE_URL + "/privacy)"];
  if (publicCatalogReady()) lines.push("- [Catalogue](" + SITE_URL + "/products)", "- [Read-only catalogue JSON](" + SITE_URL + "/api/public/catalog)");
  else lines.push("", "The updated mission catalogue is not yet published. Mission names, prices, eligibility and outcomes must not be inferred from this guide.");
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
