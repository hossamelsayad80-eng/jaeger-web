import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/public-site";

export const metadata: Metadata = {
  title: "Wellness approach and references",
  description: "Understand Jaeger’s Nutrition, Training and Focus approach, general wellness references and limitations.",
  alternates: { canonical: SITE_URL + "/approach" },
};

const references = [
  { pillar: "Nutrition", organization: "U.S. Departments of Health and Human Services and Agriculture", title: "Dietary Guidelines for Americans", url: "https://www.dietaryguidelines.gov/about-dietary-guidelines/previous-editions", description: "General dietary guidance and the current edition of the federal dietary guidelines." },
  { pillar: "Training", organization: "Centers for Disease Control and Prevention (CDC)", title: "Adult Activity: An Overview", url: "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html", description: "General recommendations on aerobic activity and muscle strengthening for adults." },
  { pillar: "Focus and recovery", organization: "National Center for Complementary and Integrative Health (NIH)", title: "Relaxation Techniques: What You Need To Know", url: "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know", description: "Overview of relaxation practices, evidence limitations and safety considerations." },
  { pillar: "Focus and recovery", organization: "Centers for Disease Control and Prevention (CDC)", title: "About Sleep", url: "https://www.cdc.gov/sleep/about/", description: "General information about sleep and healthy sleep habits." },
];

export default function ApproachPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
      <p className="font-label text-xs uppercase tracking-widest2 text-gold">Our approach</p>
      <h1 className="mt-4 font-display text-5xl text-bone lg:text-7xl">Wellness, with clarity.</h1>
      <p className="mt-6 text-lg leading-relaxed text-mist">Jaeger combines Nutrition, Training and Focus in structured lifestyle missions. The purpose is to support everyday routines, not to diagnose or treat medical conditions.</p>
      <section className="mt-12 border-t border-white/10 pt-10">
        <h2 className="font-display text-3xl text-bone">General wellness references</h2>
        <p className="mt-4 leading-relaxed text-mist">These independent resources provide background on general wellness practices. They are not studies of Jaeger, proof of mission outcomes, endorsements, or evidence of clinical validation of the app.</p>
        <ul className="mt-8 space-y-8">
          {references.map(ref => (
            <li key={ref.url}>
              <p className="font-label text-xs uppercase tracking-widest2 text-gold">{ref.pillar}</p>
              <h3 className="mt-2 text-lg text-bone"><a href={ref.url} className="underline underline-offset-4 hover:text-gold">{ref.title}</a></h3>
              <p className="mt-2 text-sm text-mist">{ref.organization}</p>
              <p className="mt-2 leading-relaxed text-mist">{ref.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 border-t border-white/10 pt-10">
        <h2 className="font-display text-3xl text-bone">Scope and limitations</h2>
        <p className="mt-4 leading-relaxed text-mist">Jaeger offers general lifestyle and wellness support. It is not a substitute for professional medical advice, diagnosis or treatment and does not manage medication. Individual experiences vary; no particular result or extension of lifespan is guaranteed. If you have a medical condition or concerns about changing your diet or exercise, seek guidance from a qualified health professional.</p>
      </section>
      <p className="mt-10 text-sm text-mist">Questions about our approach? <Link href="/contact" className="text-gold underline underline-offset-4">Contact Jaeger.</Link></p>
    </article>
  );
}
