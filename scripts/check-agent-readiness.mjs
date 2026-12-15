// Run against a local or protected preview, not the live production site.
// Usage: node scripts/check-agent-readiness.mjs http://localhost:3000 [--catalog-ready]
import assert from "node:assert/strict";
const base = process.argv[2];
if (!base) throw new Error("Provide base URL");
const ready = process.argv.includes("--catalog-ready");
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
const headers = bypass ? { "x-vercel-protection-bypass": bypass } : {};
const get = path => fetch(new URL(path, base), { headers, redirect: "error" });
const home = await get("/");
assert.equal(home.status, 200);
const html = await home.text();
assert.match(html, /Stay Sharp\./i);
assert.match(html, /apps\.apple\.com\/us\/app\/jaeger-longevity\/id6758588226/);
assert.match(html, /application\/ld\+json/);
const robots = await get("/robots.txt");
assert.equal(robots.status, 200);
assert.match(await robots.text(), /User-Agent:/i);
const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
assert.doesNotMatch(await sitemap.text(), /\/coach(?:\/|<)/);
const guide = await get("/llms.txt");
assert.equal(guide.status, 200);
assert.match(await guide.text(), /Jaeger Longevity/);
const api = await get("/api/public/catalog");
assert.equal(api.status, ready ? 200 : 503);
const data = await api.json();
if (ready) {
  assert.equal(data.schemaVersion, 1);
  assert.ok(Array.isArray(data.products) && data.products.length > 0);
  const keys = ["slug","name","description","price","currency","category","url","appStoreUrl"].sort();
  const slugs = new Set();
  for (const p of data.products) {
    assert.deepEqual(Object.keys(p).sort(), keys);
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(p.slug)); slugs.add(p.slug);
    const page = await get("/products/" + p.slug);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /rel="canonical"/);
  }
} else { assert.equal(Object.hasOwn(data, "products"), false); }
assert.equal((await get("/products/agent-readiness-nonexistent-9c2c")).status, 404);
assert.match((await get("/coach/login")).headers.get("x-robots-tag") ?? "", /noindex/i);
console.log("Agent readiness smoke checks passed");
