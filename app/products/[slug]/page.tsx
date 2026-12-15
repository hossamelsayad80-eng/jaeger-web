import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import AppStoreButton from "@/components/AppStoreButton";
import { getAgentCatalog } from "@/lib/agent-catalog";
import { isPreview, publicCatalogReady } from "@/lib/public-site";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
const getEntry = cache(async (slug: string) => {
  if (!publicCatalogReady()) notFound();
  const entry = (await getAgentCatalog()).find(p => p.slug === slug);
  if (!entry) notFound();
  return entry;
});
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getEntry((await params).slug);
  return { title: entry.name, description: entry.description ?? undefined,
    alternates: { canonical: entry.url }, openGraph: { title: entry.name, description: entry.description ?? undefined, url: entry.url },
    robots: { index: !isPreview, follow: !isPreview } };
}
export default async function ProductPage({ params }: Props) {
  const entry = await getEntry((await params).slug);
  return <article className="mx-auto max-w-4xl px-6 lg:px-10 py-20">
    <Link href="/products" className="text-sm text-gold">All products</Link>
    {entry.category && <p className="mt-8 font-label text-xs text-gold">{entry.category}</p>}
    <h1 className="mt-4 font-display text-5xl text-bone">{entry.name}</h1>
    {entry.description && <p className="mt-6 whitespace-pre-line text-lg text-mist leading-relaxed">{entry.description}</p>}
    {entry.price !== null && entry.currency && <p className="mt-6 text-gold">{entry.currency} {entry.price.toFixed(2)}</p>}
    <p className="mt-6 text-mist">Availability and actual purchase price are shown in the app.</p>
    <p className="mt-4 text-mist">Jaeger provides lifestyle and wellness support, not medical treatment or medication management.</p>
    <div className="mt-8"><AppStoreButton label="Download on the App Store" /></div>
  </article>;
}
