import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 lg:px-10 pt-20 pb-32">
      <div className="font-label text-[11px] uppercase tracking-widest2 text-gold">
        Legal
      </div>
      <h1 className="mt-3 font-display font-light text-5xl text-bone leading-[0.95]">
        Privacy Policy
      </h1>

      <div className="mt-10 rule-gold" />

      {/*
        Paste the Shopify-exported privacy policy here (export from
        Shopify admin → Settings → Policies → Privacy policy before
        you deactivate the store).
      */}
      <div className="mt-12 prose prose-invert max-w-none text-mist leading-relaxed space-y-6">
        <p>
          This policy explains how Jaeger Longevity collects, uses, and protects
          information when you interact with our website and iOS application.
        </p>

        <h2 className="font-display text-3xl text-bone">Information we collect</h2>
        <p>
          When you browse this website we collect only the minimum necessary for
          the site to function — request logs, IP, and standard analytics. No
          purchases occur on this site; transactions are handled inside the
          iOS app by Apple through In-App Purchase.
        </p>

        <h2 className="font-display text-3xl text-bone">How we use information</h2>
        <p>
          To operate and improve the site, respond to inquiries, and — when you
          opt in inside the app — to personalize your mission experience.
        </p>

        <h2 className="font-display text-3xl text-bone">Third-party AI (OpenAI)</h2>
        <p>
          Some optional features in the iOS app are powered by OpenAI
          (openai.com), a third-party AI service. When you use these features,
          the relevant data is sent to OpenAI to generate a response: for the AI
          Coach, the chat messages you send and related challenge context; for
          food, menu, and nutrition-label photo analysis, the photo you capture
          (used only when on-device analysis is unavailable). OpenAI processes
          this data to return a result and does not use API data to train its
          models. The app asks for your permission before your data is first
          sent to OpenAI, and you can decline and still use every other part of
          the app.
        </p>

        <h2 className="font-display text-3xl text-bone">Contact</h2>
        <p>
          Questions about this policy can be sent to{" "}
          <a
            href="mailto:hossamelsayad@jaegerlongevity.com"
            className="text-gold hover:underline"
          >
            hossamelsayad@jaegerlongevity.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
