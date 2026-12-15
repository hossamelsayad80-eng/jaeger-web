// Read-only checks against an authorized local/preview environment.
// Usage: node scripts/check-agent-readiness.mjs <base-url> [--catalog-ready] [--public-policy]
// --public-policy exercises production-style robots/sitemap locally, not a release authorization.
import assert from "node:assert/strict";
const base = process.argv[2];
if (!base) throw new Error("Provide base URL");
const ready = process.argv.includes("--catalog-ready");
const publicPolicy = process.argv.includes("--public-policy");
const origin = "https://www.jaegerlongevity.com";
const store = "https://apps.apple.com/us/app/jaeger-longevity/id6758588226";
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
const headers = bypass ? { "x-vercel-protection-bypass": bypass } : {};
const get = (path, agent) => fetch(new URL(path, base), {
  headers: { ...headers, ...(agent ? { "User-Agent": agent } : {}) },
  redirect: "error",
});
const bots = ["Googlebot", "bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "PerplexityBot"];
const home = await get("/");
assert.equal(home.status, 200);
const html = await home.text();
for (const text of ["Stay Sharp.", "Stay Strong.", "Nutrition", "Training", "Focus", store, "/approach"]) assert.ok(html.includes(text), "Missing homepage information: " + text);
const structured = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
assert.ok(structured.some(o => o["@type"] === "Organization" && o.name === "Jaeger Longevity" && o.url === origin && o.sameAs?.includes(store)));
assert.match(html, /rel="canonical"[^>]*href="https:\/\/www\.jaegerlongevity\.com\/?"/);
const robots = await get("/robots.txt");
assert.equal(robots.status, 200);
const robotText = await robots.text();
assert.match(robotText, /User-Agent:\s*\*/i);
if (publicPolicy) {
  assert.match(robotText, /^Allow:\s*\/\s*$/mi);
  assert.match(robotText, /^Disallow:\s*\/coach\s*$/mi);
  assert.match(robotText, /^Disallow:\s*\/api\/coach\s*$/mi);
  assert.doesNotMatch(robotText, /^Disallow:\s*\/\s*$/mi);
  assert.match(robotText, /Sitemap:\s*https:\/\/www\.jaegerlongevity\.com\/sitemap\.xml/i);
  assert.doesNotMatch(home.headers.get("x-robots-tag") ?? "", /noindex/i);
} else {
  assert.match(robotText, /^Disallow:\s*\/\s*$/mi);
  assert.match(home.headers.get("x-robots-tag") ?? "", /noindex/i);
}
const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
const sitemapText = await sitemap.text();
assert.doesNotMatch(sitemapText, /\/coach(?:\/|<)/);
if (publicPolicy) {
  for (const path of ["/", "/approach", "/contact", "/privacy", "/terms", "/delete-account"]) assert.ok(sitemapText.includes("<loc>" + origin + path + "</loc>"), "Missing sitemap URL: " + path);
} else assert.doesNotMatch(sitemapText, /<loc>/);
const guide = await get("/llms.txt");
assert.equal(guide.status, 200);
assert.match(guide.headers.get("content-type") ?? "", /text\/plain/i);
const guideText = await guide.text();
for (const term of ["Jaeger Longevity", "/approach", "/sitemap.xml", store, "not evidence"]) assert.ok(guideText.includes(term), "Missing guide information: " + term);
const approach = await get("/approach");
assert.equal(approach.status, 200);
const approachHtml = await approach.text();
for (const term of ["dietaryguidelines.gov", "cdc.gov/physical-activity-basics", "nccih.nih.gov", "cdc.gov/sleep", "not studies of Jaeger", "not a substitute"]) assert.ok(approachHtml.includes(term), "Missing evidence/limitations: " + term);
for (const path of ["/contact", "/privacy", "/terms", "/delete-account"]) assert.equal((await get(path)).status, 200, path);
const api = await get("/api/public/catalog");
assert.equal(api.status, ready ? 200 : 503);
assert.match(api.headers.get("cache-control") ?? "", /no-store/i);
const data = await api.json();
if (ready) {
  assert.equal(data.schemaVersion, 1);
  assert.ok(Array.isArray(data.products) && data.products.length > 0);
  const keys = ["slug","name","description","price","currency","category","url","appStoreUrl"].sort();
  const slugs = new Set();
  assert.equal((await get("/products")).status, 200);
  for (const p of data.products) {
    assert.deepEqual(Object.keys(p).sort(), keys);
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(p.slug)); slugs.add(p.slug);
    assert.equal(p.url, origin + "/products/" + p.slug);
    assert.equal(p.appStoreUrl, store);
    const page = await get("/products/" + p.slug);
    assert.equal(page.status, 200);
    const pageHtml = await page.text();
    assert.ok(pageHtml.includes(p.url) && pageHtml.includes(store));
    if (publicPolicy) assert.ok(sitemapText.includes(p.url));
  }
} else {
  assert.equal(Object.hasOwn(data, "products"), false);
  assert.equal((await get("/products")).status, 404);
  assert.doesNotMatch(sitemapText, /\/products(?:\/|<)/);
  assert.doesNotMatch(guideText, /\/api\/public\/catalog|\/products\)/);
}
assert.equal((await get("/products/agent-readiness-nonexistent-9c2c")).status, 404);
assert.match((await get("/coach/login")).headers.get("x-robots-tag") ?? "", /noindex/i);
for (const agent of bots) {
  const response = await get("/", agent);
  assert.equal(response.status, 200, agent);
  assert.ok((await response.text()).includes("Stay Sharp."), agent);
}
console.log("Agent readiness HTTP smoke checks passed for " + (publicPolicy ? "public policy" : "protected preview policy") + ". User-agent simulations do not establish real crawler access, indexing or recommendations.");
