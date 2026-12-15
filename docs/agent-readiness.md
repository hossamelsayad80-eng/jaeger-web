# WEB-AGENT-001 / WEB-AUDIT-001 — Pre-preview and launch acceptance

Scope: US-first digital wellness. Discovery and recommendation (levels 1–2), with conversion through the iOS app. No medical treatment, medication management, agent checkout, physical fulfillment or subscription changes. No merge, production deploy, paid features or catalogue activation without explicit approval.

## Publication gate
- JAEGER_PUBLIC_CATALOG_READY must remain false until Mission Creation hands over the approved public catalogue and the database RPC is verified. The homepage and shared product retrieval return no products, the catalogue index and detail routes return 404, the read-only API returns 503, and sitemap/agent guide omit catalogue URLs.
- Public RPC must independently enforce publication status and exclude legacy, draft, disabled, physical and internal items. Verify permissions with anonymous access. Website gating is not database access control.
- Preview must be authenticated and noindex; robots.txt disallows all, sitemap is empty. Public production policy permits public pages, excludes coach routes from crawling and sitemap, and serves canonical sitemap. No change to model-training crawler permissions was requested. robots.txt is not authentication.

## Scientific transparency
The /approach page links to government public wellness references for Nutrition, Training and Focus/recovery. These are background references, not Jaeger-specific efficacy evidence, clinical validation, endorsements or a substitute for medical advice. No invented authors, credentials, review dates, results or studies.
Mission Creation must supply a separately approved public evidence mapping per mission: reference identifiers/URLs, dates or editions, supported statements, applicability, limitations, review status and version. Use the existing knowledge bases, not a duplicate research library. Only claim review or evidence support when the documented approval exists.

## Catalogue contract — awaiting Mission Creation
Existing projection: slug, name, description, price, currency, category, URL, App Store URL. Do not infer additional fields from legacy rows.
For Level 2 recommendation, agree an approved versioned projection with mission identity, duration, target audience and goals, exclusions and limitations, included support and pillars, intended outcomes (not guarantees), market and actual current price, one-time purchase model, approved public evidence links and Discovery distinction. Validate HTML, JSON and sitemap from one source. App Store availability/pricing must agree with app entitlements. Do not expose raw research, paid content, personal health data or unapproved catalogue.

## Pre-preview executable checks
1. Checkout exact draft branch SHA. Run npm ci, npx tsc --noEmit, npm run build. Verify legal and coach routes; do not deploy production.
2. Start local server with VERCEL_ENV=preview and flag false. Run node scripts/check-agent-readiness.mjs http://localhost:3000. Restart with production-style local policy (unset VERCEL_ENV) and run the same script with --public-policy. Keep local server private.
3. Test --catalog-ready only with an approved isolated fixture and never with unapproved live RPC data.
4. Verify original image files, desktop/mobile visual treatment, contrast, 320/390/768/1440px widths, keyboard navigation, accessible headings/links, image optimization and performance. Target LCP <=2.5 s, CLS <=0.1, INP <=200 ms at 75th percentile when sufficient real-user data exists; distinguish synthetic from field measurements.
5. Smoke tests simulate user agents, not verified bot IPs. Verify real hosting protection/firewall rules separately.

## Public discovery and indexing — release verification
- Pre-preview domain audit: Vercel reports jaegerlongevity.com verified with no redirect and does not list www.jaegerlongevity.com as a project domain. Canonical site origin corrected to the verified apex. No DNS or project-domain changes made. Confirm any www redirect independently before release.
- Check DNS, HTTPS and single canonical apex origin https://jaegerlongevity.com; verify www redirect if configured, HTTP 200 on approved routes, crawlable SSR HTML, metadata, JSON-LD, sitemap, robots and absence of unintended noindex.
- Confirm Google Search Console and Bing Webmaster Tools property ownership; submit sitemap only after approved public release. Inspect URL index status, crawl reports and errors. Use IndexNow only for changed published URLs if separately configured.
- Check actual requests for Googlebot, bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot using provider guidance and verified IPs where available. Test user-directed fetches separately. Do not broadly disable firewalls or authenticate bots via user-agent alone.
- Platform guidance: https://developers.openai.com/api/docs/bots ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a ; https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler ; https://docs.perplexity.ai/guides/bots
- Indexing and recommendations are external decisions, not guaranteed. llms.txt is optional navigation, not an indexing requirement.

## External AI evaluation protocol
Baseline evidence: on 2026-12-15 search surfaced the old public website with legacy products; the retrieved US App Store listing also showed legacy IAP names/prices. This is not proof of current platform rankings or all live listing fields.
After public release, test ChatGPT Search, Google AI Mode/Overviews, Gemini, Perplexity, Claude web search and Bing/Copilot with US English, fresh sessions, no seeded Jaeger context for unbranded queries. Record date, platform/model, region, prompt, answer, citations, URL and factual errors.
Prompt set: (1) What is Jaeger Longevity and where is its official app? (2) Find a structured digital wellness program combining nutrition, strength and focus. (3) Compare suitable one-time purchase lifestyle missions for a busy adult. (4) What does Jaeger’s Discovery Experience include? (5) What are Jaeger’s mission duration, pricing and limitations? (6) Is Jaeger a medication-management or clinical service?
Score separately: discovery, correct official citation, brand/category accuracy, approved mission facts, limitations, conversion link. Never require an AI to recommend Jaeger over a better-fit alternative. No incorrect price, medical claim or unpublished feature accepted. Record no-result cases honestly. Re-run after indexing and content changes.

## Conversion and launch coordination
Verify US listing URL https://apps.apple.com/us/app/jaeger-longevity/id6758588226, app identity, website links, seller identity and regional availability. Align current screenshots, description, IAP names/prices and privacy disclosure with approved V2 app and catalogue; no App Store changes in this work package. Test a real iPhone path: website CTA -> App Store -> install/open -> registration -> Discovery -> eligible mission purchase in appropriate test environment. Confirm deep links only if implemented.
Measure acquisition with existing approved analytics: agent/search referrals, website CTA clicks, App Store campaign attribution where available, installs, registration and purchases. Do not claim person-level cross-platform attribution without evidence or collect health data for marketing. No new paid analytics or tracking without approval.
Release requires source checks, visual review, approved catalogue, app/App Store alignment, founder approval and post-release live checks. This document defines acceptance criteria, not completed tests.
