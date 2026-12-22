import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | HeadcanonSpace",
  description: "Read the HeadcanonSpace terms for using our free headcanon generators and guides, including user content, acceptable use, and site limits.",
  alternates: {
    canonical: "https://headcanonspace.com/terms-of-service/",
  },
  openGraph: {
    title: "Terms of Service | HeadcanonSpace",
    description: "Read the HeadcanonSpace terms for using our free headcanon generators and guides, including user content, acceptable use, and site limits.",
    url: "https://headcanonspace.com/terms-of-service/",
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
    title: "Terms of Service | HeadcanonSpace",
    description: "Read the HeadcanonSpace terms for using our free headcanon generators and guides, including user content, acceptable use, and site limits.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up prose-page">
      <h1>Terms of Service</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--color-ink-4)" }}>
        Last updated: 20 December 2026
      </p>

      <div className="mt-8">
        <section>
          <p>
            HeadcanonSpace is operated by the HeadcanonSpace Team. By using headcanonspace.com, you agree to these Terms of Service. If you do not agree, do not use the site. For questions, contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Service</h2>
          <p>
            HeadcanonSpace provides free headcanon generators and writing guides for a general audience and is not directed at children under 13. Our tools do not require an account and use curated templates written by our team, not AI.
          </p>
        </section>

        <section>
          <h2>Acceptable use</h2>
          <p>
            You agree to use the site lawfully and manually. You must not use automated bots, scrapers, or scripts to bulk-query the generators or overload our hosting, and you must not use the site to promote harassment, hate speech, or illegal activity.
          </p>
        </section>

        <section>
          <h2>Your input and generated results</h2>
          <p>
            What you type into the generators runs in your browser and is not published on this site. You are responsible for how you use generated results. Results are for personal creative writing only and grant no licence to any third party&apos;s characters, worlds, or other intellectual property. See our{" "}
            <Link href="/disclaimer/" className="underline hover:opacity-80">
              Disclaimer
            </Link>{" "}
            for full details before publishing or commercially using any work based on a result.
          </p>
        </section>

        <section>
          <h2>Our content</h2>
          <p>
            The site&apos;s design, code, templates, and writing guides belong to the HeadcanonSpace Team. Fandom names, characters, and third-party works mentioned on this site belong to their respective owners.
          </p>
        </section>

        <section>
          <h2>Privacy</h2>
          <p>
            How we handle cookies, analytics, advertising, browser storage, and feedback is explained in our{" "}
            <Link href="/privacy-policy/" className="underline hover:opacity-80">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>Copyright and rights concerns</h2>
          <p>
            If you believe content on this site infringes your copyright or other intellectual-property rights, please follow our{" "}
            <Link href="/dmca/" className="underline hover:opacity-80">
              DMCA / Copyright Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>Availability and liability</h2>
          <p>
            The site is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability, accuracy, or fitness for a particular purpose. To the fullest extent permitted by law, we are not liable for your use of the site or generated results. Nothing in these terms limits mandatory consumer rights that cannot be excluded by law.
          </p>
        </section>

        <section>
          <h2>Changes to these terms</h2>
          <p>
            We may update these Terms of Service or change features on the site. The date above shows the latest version, and continued use of the site after updates means you accept the revised terms.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            or visit our{" "}
            <Link href="/contact/" className="underline hover:opacity-80">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
