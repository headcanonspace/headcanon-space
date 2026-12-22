import type { Metadata } from "next";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | HeadcanonSpace",
  description: "Contact HeadcanonSpace for feedback, corrections, copyright questions, or site help. Email hello@headcanonspace.com or use the contact form.",
  alternates: {
    canonical: "https://headcanonspace.com/contact/",
  },
  openGraph: {
    title: "Contact | HeadcanonSpace",
    description: "Contact HeadcanonSpace for feedback, corrections, copyright questions, or site help. Email hello@headcanonspace.com or use the contact form.",
    url: "https://headcanonspace.com/contact/",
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
    title: "Contact | HeadcanonSpace",
    description: "Contact HeadcanonSpace for feedback, corrections, copyright questions, or site help. Email hello@headcanonspace.com or use the contact form.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up prose-page">
      <h1>Contact</h1>
      
      <div className="mt-8">
        <section>
          <p className="text-lg" style={{ color: "var(--color-ink-2)" }}>
            We value your input! Whether you have a question, a brilliant idea for a new generator, or just want to say hi, we're always happy to hear from our users.
          </p>
        </section>

        <section>
          <h2>How Can We Help?</h2>
          <p>
            Since HeadcanonSpace is managed by a very small, passionate team, we prioritize specific types of feedback:
          </p>
          <ul className="list-disc list-inside space-y-3 mt-4">
            <li><strong>Bug Reports:</strong> Is a generator spitting out broken sentences? Did styling break on your phone? Let us know!</li>
            <li><strong>Feature Requests:</strong> Want a specific fandom trope added? A new color scheme? A dedicated "Found Family" generator? Drop your ideas.</li>
            <li><strong>General Feedback:</strong> Tell us what you love or what you feel is missing from the experience.</li>
          </ul>
        </section>

        <section>
          <h2>Get in Touch</h2>
          <p>
            The best way to reach us is by email at{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            .
          </p>
          <div className="mt-6 p-6 rounded-xl flex items-center gap-4" style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}>
            <span className="flex items-center justify-center w-12 h-12 rounded-full text-xl" style={{ background: "var(--color-primary-lt)", color: "var(--color-primary)" }}>
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <div>
              <a
                href="mailto:hello@headcanonspace.com"
                className="font-medium text-[16px] hover:underline"
                style={{ color: "var(--color-text)" }}
              >
                hello@headcanonspace.com
              </a>
              <p className="text-[14px]" style={{ color: "var(--color-ink-4)" }}>Send bug reports, feature ideas, or general feedback.</p>
            </div>
          </div>
        </section>

        <section>
          <div className="prose-callout mt-8 text-[14px]">
            We do not promise a reply or a reply time. Clear details help fix faster. Do not send passwords or sensitive personal information.
          </div>
        </section>
      </div>
    </div>
  );
}
