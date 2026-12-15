import Link from "next/link";
import { getImageProps } from "next/image";
import { getPublicProducts } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import AppStoreButton from "@/components/AppStoreButton";
import { SITE_URL, APP_STORE_URL, safeJsonLd, publicCatalogReady } from "@/lib/public-site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: SITE_URL + "/" } };

// Revalidate the homepage every 5 minutes so product changes show up
// without you redeploying.
export const revalidate = 300;

export default async function HomePage() {
  const products = publicCatalogReady() ? await getPublicProducts() : [];
  const featured = products.slice(0, 8);
  // Art direction uses the original Jaeger app backgrounds at their native aspect ratios.
  const desktop = getImageProps({
    src: "/images/jaeger/mountain-bg.jpg", alt: "", width: 1536, height: 1024,
    sizes: "100vw", quality: 80,
  }).props;
  const mobile = getImageProps({
    src: "/images/jaeger/landing-bg.png", alt: "", width: 1024, height: 1536,
    sizes: "100vw", quality: 80, loading: "eager", fetchPriority: "high",
  }).props;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({
        "@context": "https://schema.org", "@type": "Organization", name: "Jaeger Longevity",
        url: SITE_URL, slogan: "Stay Sharp. Stay Strong.", sameAs: [APP_STORE_URL],
      }) }} />
      {/* HERO */}
      <section className="jaeger-cinematic-hero relative isolate overflow-hidden">
        <picture aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 block">
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...mobile} className="block h-full w-full object-cover object-[50%_25%] md:object-center" />
        </picture>
        <div aria-hidden="true" className="pointer-events-none jaeger-cinematic-overlay absolute inset-0 z-10" />
        <div className="relative z-20 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-6 pb-10 pt-[clamp(12rem,38svh,24rem)] md:min-h-[min(82svh,860px)] md:justify-center md:py-24 lg:px-10">
          <div className="font-label text-[11px] uppercase tracking-widest2 text-gold">
            Your health. Your mission.
          </div>

          <h1 className="mt-6 font-display font-light text-[clamp(2.75rem,8.5vw,6.5rem)] leading-[0.98] text-bone max-w-5xl">
            <em className="text-gold not-italic">Stay Sharp.</em>
            <br />
            Stay Strong.
          </h1>

          <p className="mt-6 max-w-[48ch] text-base text-bone leading-relaxed sm:text-lg">
            Jaeger brings nutrition, training and Focus together in structured lifestyle missions. Build healthier routines with personalized wellness support, one mission at a time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AppStoreButton label="Explore the app" className="min-h-[44px]" />
            <Link
              href="#pillars"
              className="inline-flex min-h-[44px] items-center font-label text-[11px] uppercase tracking-widest2 text-bone hover:text-gold underline underline-offset-8 decoration-gold/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              Explore the three pillars →
            </Link>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section id="pillars" className="scroll-mt-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
          <div className="font-label text-[11px] uppercase tracking-widest2 text-gold">
            Three Pillars
          </div>
          <h2 className="mt-3 font-display font-light text-4xl lg:text-5xl text-bone max-w-3xl">
            Three pillars. One coordinated experience.
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Nutrition",
                body: "Balanced nutrition guidance, recipes and practical everyday food choices.",
              },
              {
                n: "02",
                title: "Training",
                body: "Guided exercise and strength training suited to your capabilities and lifestyle.",
              },
              {
                n: "03",
                title: "Focus",
                body: "Guided routines supporting focus, relaxation and everyday wellbeing.",
              },
            ].map((p) => (
              <div key={p.n} className="group">
                <div className="font-display text-6xl text-gold/30 group-hover:text-gold/70 transition-colors">
                  {p.n}
                </div>
                <div className="mt-3 rule-gold w-16" />
                <h3 className="mt-4 font-display text-3xl text-bone">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist max-w-xs">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-mist"><Link href="/approach" className="text-gold underline underline-offset-4">Our wellness approach and references</Link></p>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      {featured.length > 0 && (
        <section className="border-t border-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
            <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
              <div>
                <div className="font-label text-[11px] uppercase tracking-widest2 text-gold">
                  Catalog
                </div>
                <h2 className="mt-3 font-display font-light text-4xl lg:text-5xl text-bone">
                  A glimpse inside.
                </h2>
              </div>
              <Link
                href="/products"
                className="font-label text-[11px] uppercase tracking-widest2 text-bone/80 hover:text-gold border-b border-bone/20 hover:border-gold pb-1"
              >
                View all →
              </Link>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA STRIP */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-24 text-center">
          <div className="font-label text-[11px] uppercase tracking-widest2 text-gold">
            Now on iOS
          </div>
          <h2 className="mt-3 font-display font-light text-4xl lg:text-6xl text-bone max-w-3xl mx-auto">
            The full experience lives in the app.
          </h2>
          <p className="mt-5 max-w-prose2 mx-auto text-mist">
            Explore Jaeger on iOS. Lifestyle and wellness support, not medical treatment or medication management.
          </p>
          <div className="mt-8 flex justify-center">
            <AppStoreButton />
          </div>
        </div>
      </section>
    </>
  );
}
