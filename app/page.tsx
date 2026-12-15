import Link from "next/link";
import { getImageProps } from "next/image";
import { getPublicProducts } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import AppStoreButton from "@/components/AppStoreButton";
import { SITE_URL, APP_STORE_URL, safeJsonLd } from "@/lib/public-site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: SITE_URL + "/" } };

// Revalidate the homepage every 5 minutes so product changes show up
// without you redeploying.
export const revalidate = 300;

export default async function HomePage() {
  const products = await getPublicProducts();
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
        <picture aria-hidden="true" className="absolute inset-0 -z-20 block">
          <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...mobile} className="h-full w-full object-cover object-[50%_38%] md:object-center" />
        </picture>
        <div aria-hidden="true" className="jaeger-cinematic-overlay absolute inset-0 -z-10" />
        <div className="relative mx-auto flex min-h-[min(82svh,860px)] max-w-7xl flex-col justify-end px-6 pb-16 pt-40 md:justify-center md:py-28 lg:px-10">
          <div className="font-label text-[11px] uppercase tracking-widest2 text-gold animate-rise motion-reduce:animate-none">
            Your health. Your mission.
          </div>

          <h1 className="mt-6 font-display font-light text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] text-bone max-w-5xl animate-rise motion-reduce:animate-none" style={{ animationDelay: "120ms" }}>
            <em className="text-gold not-italic">Stay Sharp.</em>
            <br />
            Stay Strong.
          </h1>

          <p className="mt-6 max-w-[48ch] text-base text-bone leading-relaxed animate-rise motion-reduce:animate-none sm:text-lg" style={{ animationDelay: "220ms" }}>
            Jaeger brings nutrition, training and Focus together in structured lifestyle missions. Build healthier routines with personalized wellness support, one mission at a time.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 animate-rise motion-reduce:animate-none" style={{ animationDelay: "320ms" }}>
            <AppStoreButton />
            <Link
              href="/products"
              className="font-label text-[11px] uppercase tracking-widest2 text-bone/80 hover:text-gold border-b border-bone/20 hover:border-gold pb-1 transition-colors"
            >
              Browse the catalog →
            </Link>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="border-t border-white/5">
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
