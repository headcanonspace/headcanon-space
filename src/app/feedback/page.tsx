import type { Metadata } from "next";
import Link from "next/link";
import FeedbackForm from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback | HeadcanonSpace",
  description: "Send feedback about HeadcanonSpace generators and guides. Tell us what worked, what broke, and what headcanon tools you want next.",
  alternates: {
    canonical: "https://headcanonspace.com/feedback/",
  },
  openGraph: {
    title: "Feedback | HeadcanonSpace",
    description: "Send feedback about HeadcanonSpace generators and guides. Tell us what worked, what broke, and what headcanon tools you want next.",
    url: "https://headcanonspace.com/feedback/",
    siteName: "HeadcanonSpace",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        width: 1200,
        height: 630,
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Feedback | HeadcanonSpace",
    description: "Send feedback about HeadcanonSpace generators and guides. Tell us what worked, what broke, and what headcanon tools you want next.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up">
      <div className="text-center mb-10 max-w-[620px] mx-auto">
        <p className="section__label">Help Us Improve</p>
        <h1 className="text-[32px] md:text-[40px] font-normal leading-tight tracking-[-1px] mb-4" style={{ fontFamily: "var(--font-serif)", color: "var(--color-text)" }}>
          Share Your Feedback
        </h1>
        <p className="section__lead mx-auto text-center" style={{ color: "var(--color-ink-3)", fontSize: "16px" }}>
          Send a bug report, a feature idea, or general feedback. Your message is sent by email to{" "}
          <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
            hello@headcanonspace.com
          </a>
          . You can also email us directly at the same address.
        </p>
      </div>

      <div className="max-w-[620px] mx-auto">
        <FeedbackForm />
      </div>

      <hr className="my-16" style={{ borderColor: "var(--color-border)" }} />

      <div className="prose-page mt-12 space-y-8" style={{ color: "var(--color-ink-2)" }}>
        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.5px]" style={{ color: "var(--color-text)" }}>
            How Feedback Works
          </h2>
          <p className="leading-relaxed text-[15px]" style={{ color: "var(--color-ink-3)" }}>
            When you submit this form, your feedback is sent by email to hello@headcanonspace.com. We read bug reports, feature requests, and general suggestions and use them to decide what to fix or build next.
          </p>
          <p className="leading-relaxed text-[15px]" style={{ color: "var(--color-ink-3)" }}>
            We do not promise a reply or a reply time. If you want a reply, add your email address in the form.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.5px]" style={{ color: "var(--color-text)" }}>
            What Makes a Good Bug Report?
          </h2>
          <p className="leading-relaxed text-[15px]" style={{ color: "var(--color-ink-3)" }}>
            Clear details help us find and fix the problem faster. If you can, include:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[15px] pl-2" style={{ color: "var(--color-ink-3)" }}>
            <li><strong style={{ color: "var(--color-text)" }}>Where it happened:</strong> Mention which generator or page you were using and what options or inputs were selected.</li>
            <li><strong style={{ color: "var(--color-text)" }}>What went wrong:</strong> Describe what you saw, such as broken text, a layout issue on your screen, or a button that did not respond.</li>
            <li><strong style={{ color: "var(--color-text)" }}>Device and browser:</strong> Let us know whether you were on a phone, tablet, or desktop, and which browser you used.</li>
            <li><strong style={{ color: "var(--color-text)" }}>Steps to repeat it:</strong> List the quick steps that trigger the issue so we can reproduce and fix it.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.5px]" style={{ color: "var(--color-text)" }}>
            Suggesting New Generators and Tropes
          </h2>
          <p className="leading-relaxed text-[15px]" style={{ color: "var(--color-ink-3)" }}>
            HeadcanonSpace has seven generators: Character, Relationship, Scenario, Random, Friendship, OC, and Sibling. Our generators use curated templates. If a generator, trope, or template style is missing, tell us what you were trying to write.
          </p>
          <ul className="list-disc list-inside space-y-2 text-[15px] pl-2" style={{ color: "var(--color-ink-3)" }}>
            <li><strong style={{ color: "var(--color-text)" }}>Fandom needs:</strong> Tell us which settings, genres, or character dynamics you write most often.</li>
            <li><strong style={{ color: "var(--color-text)" }}>Trope ideas:</strong> Share specific tropes, relationship dynamics, or prompt styles you would like added to the templates.</li>
            <li><strong style={{ color: "var(--color-text)" }}>Workflow ideas:</strong> Suggest practical improvements that make generating, copying, or saving prompts easier.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.5px]" style={{ color: "var(--color-text)" }}>
            What Happens to Your Feedback?
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-[15px] pl-2" style={{ color: "var(--color-ink-3)" }}>
            <li><strong style={{ color: "var(--color-text)" }}>Review:</strong> Feedback arrives by email. Bug reports checked first. Feature suggestions kept for future updates.</li>
            <li><strong style={{ color: "var(--color-text)" }}>How long we keep it:</strong> We keep feedback for up to 12 months, then delete it.</li>
            <li><strong style={{ color: "var(--color-text)" }}>Updates:</strong> Fix or new generator published on website.</li>
          </ol>
          <p className="leading-relaxed text-[15px]" style={{ color: "var(--color-ink-3)" }}>
            HeadcanonSpace is for a general audience and is not directed at children under 13. Tools do not require account. Feedback should not include a child&apos;s personal details. If you are a parent or guardian and believe a child has sent us personal information, contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            and we will delete it. For privacy details, see our{" "}
            <Link href="/privacy-policy/" className="underline hover:opacity-80">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
