export const SITE_URL = "https://www.jaegerlongevity.com";
export const APP_STORE_URL = "https://apps.apple.com/us/app/jaeger-longevity/id6758588226";
export const BRAND_TAGLINE = "Stay Sharp. Stay Strong.";
export const isPreview = process.env.VERCEL_ENV === "preview";
export const publicCatalogReady = () => process.env.JAEGER_PUBLIC_CATALOG_READY === "true";
export const productUrl = (slug: string) => new URL("/products/" + encodeURIComponent(slug), SITE_URL).href;
export const safeJsonLd = (value: object) => JSON.stringify(value).replace(/</g, "\\u003c");
