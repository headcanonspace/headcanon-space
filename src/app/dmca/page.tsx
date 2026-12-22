import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DMCA / Copyright Policy | HeadcanonSpace",
  description: "HeadcanonSpace copyright policy: how to send a copyright notice or counter-notice about content on headcanonspace.com, and what information to include.",
  alternates: {
    canonical: "https://headcanonspace.com/dmca/",
  },
  openGraph: {
    title: "DMCA / Copyright Policy | HeadcanonSpace",
    description: "HeadcanonSpace copyright policy: how to send a copyright notice or counter-notice about content on headcanonspace.com, and what information to include.",
    url: "https://headcanonspace.com/dmca/",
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
    title: "DMCA / Copyright Policy | HeadcanonSpace",
    description: "HeadcanonSpace copyright policy: how to send a copyright notice or counter-notice about content on headcanonspace.com, and what information to include.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function DmcaPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up prose-page">
      <h1>DMCA / Copyright Policy</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--color-ink-4)" }}>
        Last updated: 20 December 2026
      </p>

      <div className="mt-8">
        <section>
          <p>
            HeadcanonSpace is operated by the HeadcanonSpace Team. We respect the intellectual property rights of others.
          </p>
          <p>
            Our templates, guides, and examples are written by our team. Fandom names, characters, and other third-party material mentioned on this site belong to their respective owners. We are not affiliated with, endorsed by, or sponsored by any of them. See our{" "}
            <Link href="/disclaimer/" className="underline hover:opacity-80">
              Disclaimer
            </Link>
            .
          </p>
          <p>
            Our generators run in your browser. They do not publish the names or text you enter on this site.
          </p>
        </section>

        <section>
          <h2>How to send a copyright notice</h2>
          <p>
            If you believe content on headcanonspace.com infringes your copyright, email{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            with the subject line: Copyright Notice.
          </p>
          <p>Please include:</p>
          <ol className="list-decimal list-inside space-y-2 mt-4">
            <li>Your full name and contact information, including an email address we can reply to.</li>
            <li>Identification of the copyrighted work you claim has been infringed.</li>
            <li>The exact URL on headcanonspace.com of the material you claim is infringing, and a description of that material.</li>
            <li>A statement that you have a good-faith belief that the use is not authorised by the copyright owner, its agent, or the law.</li>
            <li>A statement that the information in your notice is accurate and, under penalty of perjury, that you are the copyright owner or are authorised to act for the owner.</li>
            <li>Your physical or electronic signature.</li>
          </ol>
          <p className="mt-4">
            A notice that does not include this information may not be valid. We may ask for the missing details before acting.
          </p>
          <p>
            Please do not send legal notices through the feedback form.
          </p>
        </section>

        <section>
          <h2>What happens next</h2>
          <p>
            We review copyright notices sent to the address above. If a notice is valid, we will remove or disable access to the identified material. Where practical, we will notify the person who provided the material. We may share your notice with that person.
          </p>
          <p>
            We do not promise a specific response time.
          </p>
        </section>

        <section>
          <h2>Counter-notice</h2>
          <p>
            If material you provided was removed and you believe this was a mistake or misidentification, you may send a counter-notice to{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            with the subject line: Copyright Counter-Notice.
          </p>
          <p>Please include:</p>
          <ol className="list-decimal list-inside space-y-2 mt-4">
            <li>Your full name, address, phone number, and email address.</li>
            <li>Identification of the material removed and the URL where it appeared.</li>
            <li>A statement under penalty of perjury that you have a good-faith belief the material was removed by mistake or misidentification.</li>
            <li>A statement that you consent to the jurisdiction of the Federal District Court for the judicial district where you live, or, if you live outside the United States, for any judicial district where we may be found, and that you will accept service of process from the person who sent the original notice.</li>
            <li>Your physical or electronic signature.</li>
          </ol>
          <p className="mt-4">
            We may share your counter-notice with the person who sent the original notice.
          </p>
        </section>

        <section>
          <h2>Repeat infringers</h2>
          <p>
            Where appropriate, we will restrict or end access for people who repeatedly infringe copyright. Because our tools do not require accounts, this may include removing content and blocking abusive use of the site.
          </p>
        </section>

        <section>
          <h2>False notices</h2>
          <p>
            Please do not send a notice you know to be false. Under US law, a person who knowingly misrepresents that material is infringing may be liable for damages.
          </p>
        </section>

        <section>
          <h2>Trademark and other rights</h2>
          <p>
            For trademark or other intellectual-property concerns, email{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            with the subject line: Intellectual Property Concern. Please identify the right you own, the material concerned, and its exact URL on this site.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            We may update this policy. The date above shows the latest version.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Copyright notices and counter-notices:{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            . For other questions, see our{" "}
            <Link href="/contact/" className="underline hover:opacity-80">
              Contact page
            </Link>{" "}
            or our{" "}
            <Link href="/terms-of-service/" className="underline hover:opacity-80">
              Terms of Service
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
