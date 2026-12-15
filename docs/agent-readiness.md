# WEB-AGENT-001 — Draft agent reachability foundation

Do not merge or enable production without founder approval. No catalogue duplication, database migrations or coach logic changes. Mission Creation owns the public catalogue.

## Publication gate
JAEGER_PUBLIC_CATALOG_READY defaults to false. New detail pages return 404, the read-only API returns 503 and the sitemap omits catalogue URLs. Existing public homepage/catalogue RPC usage remains unchanged; existing cards already referenced missing detail routes. Do not enable the flag until legacy items are retired and the public RPC is verified. Preview noindex is not access control: protect previews at the hosting layer.

## Catalogue dependency
Confirm the existing public RPC returns only approved, published, active public offerings and excludes draft, disabled, physical and internal-only items. Confirm stable unique slugs and public fields; verify price units (major currency units), USD pricing and App Store availability. The existing known data shape does not yet specify duration, intended outcomes, eligibility, limitations, included support, references or Discovery distinction. Agree public fields with Mission Creation before extending the projection. Verify database permissions and publication filtering independently. Do not expose raw data, private research or paid content.

## Verification
1. Run npm ci, npx tsc --noEmit and npm run build. Check coach and legal routes.
2. Run the smoke script against a protected local/preview environment, first with flag off, then with approved test fixture and flag on.
3. Verify canonical domain, redirects, rendered HTML, sitemap and API consistency. Verify crawler and hosting firewall access; verify search indexing and crawler logs separately.
4. Check legacy catalogue retirement, public RPC field approval, current pricing and app availability.
5. Verify preview protection and that no sensitive data can be returned.
6. Obtain founder release approval. No guarantee of AI recommendations or rankings.

The optional llms.txt is a navigation guide. Organization JSON-LD is included; product-level markup is deferred until verified mission data exists. No analytics or user health information collected in this package.
