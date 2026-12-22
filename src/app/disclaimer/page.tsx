import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | HeadcanonSpace",
  description: "HeadcanonSpace disclaimer: generator results are fan-made, not official canon. We are not affiliated with any franchise. See how to raise copyright concerns.",
  alternates: {
    canonical: "https://headcanonspace.com/disclaimer/",
  },
  openGraph: {
    title: "Disclaimer | HeadcanonSpace",
    description: "HeadcanonSpace disclaimer: generator results are fan-made, not official canon. We are not affiliated with any franchise. See how to raise copyright concerns.",
    url: "https://headcanonspace.com/disclaimer/",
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
    title: "Disclaimer | HeadcanonSpace",
    description: "HeadcanonSpace disclaimer: generator results are fan-made, not official canon. We are not affiliated with any franchise. See how to raise copyright concerns.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up prose-page">
      <h1>Disclaimer</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--color-ink-4)" }}>
        Last updated: 20 December 2026
      </p>

      <div className="mt-8">
        <section>
          <p>
            HeadcanonSpace is an independent fan site with generator tools and writing guides. It is operated by the HeadcanonSpace Team. It is for a general audience and is not directed at children under 13. Learn more on our{" "}
            <Link href="/about/" className="underline hover:opacity-80">
              About page
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>No affiliation</h2>
          <p>
            No author, book, film, TV show, game, studio, publisher, or franchise named on this site runs, approves, or sponsors HeadcanonSpace. We are not affiliated with, endorsed by, or sponsored by any of them.
          </p>
          <p>
            References to third-party works, characters, names, or marks are made only to identify the subject being discussed or illustrated. Rights in third-party works and in any associated names and marks remain with their respective owners.
          </p>
        </section>

        <section>
          <h2>Generated results</h2>
          <p>
            Our generators use templates written by our team and the options you select. They do not use AI to generate results.
          </p>
          <p>
            Results are fan-made ideas to start your own writing. They are not official canon. Canon means the official story facts. A result may not fit a fandom&apos;s story, rules, or community standards, so check and edit it before you use it. Another user may get the same or a similar result.
          </p>
          <p>
            We do not promise that a result is original, unique, accurate, free of third-party rights, or suitable for publication or sale.
          </p>
          <p>
            You may use generated results for your personal creative writing. This site does not give you rights to another person&apos;s characters, world, or other intellectual property, and we grant no licence to use any third party&apos;s work. A result may be based on protected material. Before you publish, sell, or otherwise commercially use work based on a result, obtain any permission required and get your own legal advice where needed. See our{" "}
            <Link href="/terms-of-service/" className="underline hover:opacity-80">
              Terms of Service
            </Link>{" "}
            for the rules for using this site.
          </p>
          <p>
            Do not enter private, sensitive, or confidential information into the generators.
          </p>
        </section>

        <section>
          <h2>Guides and information</h2>
          <p>
            Our guides give general creative-writing information only. We try to keep them correct, but mistakes are possible and information may become outdated. The guides are not legal, copyright, publishing, or other professional advice, and they do not create an adviser-client relationship. Laws differ by country.
          </p>
        </section>

        <section>
          <h2>Availability</h2>
          <p>
            The site is provided &ldquo;as is.&rdquo; The site may be offline at times, and tools, templates, and content may change or be removed. We cannot promise the site will always work or be error-free.
          </p>
        </section>

        <section>
          <h2>External links and advertising</h2>
          <p>
            This site may link to other websites and may show third-party advertising. Links and advertisements may take you to other websites. We do not control those websites or advertisers, and a link or advertisement is not our endorsement or recommendation. Check the other site&apos;s terms and privacy policy before using it. See our{" "}
            <Link href="/privacy-policy/" className="underline hover:opacity-80">
              Privacy Policy
            </Link>{" "}
            for information about cookies, personalised advertising, and your choices.
          </p>
          <p>
            To the fullest extent permitted by applicable law, we are not responsible for third-party websites, advertisements, or content. Nothing in this Disclaimer excludes liability that cannot lawfully be excluded or limits mandatory consumer rights.
          </p>
        </section>

        <section>
          <h2>Copyright and other rights concerns</h2>
          <p>
            If you believe content on this site infringes your copyright, please follow our{" "}
            <Link href="/dmca/" className="underline hover:opacity-80">
              DMCA / Copyright Policy page
            </Link>{" "}
            so your notice includes everything we need. For trademark or other intellectual-property concerns, contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Changes to this Disclaimer</h2>
          <p>
            We may update this Disclaimer. The date above shows the latest version.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about this page? Email{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            or use our{" "}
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
