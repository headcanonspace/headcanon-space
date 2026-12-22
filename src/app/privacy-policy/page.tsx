import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | HeadcanonSpace",
  description: "How HeadcanonSpace handles cookies, analytics, advertising, saved results, and feedback information.",
  alternates: {
    canonical: "https://headcanonspace.com/privacy-policy/",
  },
  openGraph: {
    title: "Privacy Policy | HeadcanonSpace",
    description: "How HeadcanonSpace handles cookies, analytics, advertising, saved results, and feedback information.",
    url: "https://headcanonspace.com/privacy-policy/",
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
    title: "Privacy Policy | HeadcanonSpace",
    description: "How HeadcanonSpace handles cookies, analytics, advertising, saved results, and feedback information.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-[760px] px-6 py-16 md:py-24 animate-fade-up prose-page">
      <h1>Privacy Policy</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--color-ink-4)" }}>
        Last updated: 20 December 2026
      </p>

      <div className="mt-8">
        <section>
          <p>
            HeadcanonSpace is operated by the HeadcanonSpace Team. This policy explains what information we collect when you use headcanonspace.com, how we use it, and the choices you have. For privacy questions, contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Information you provide</h2>
          <p>
            You do not need an account to use our generators. If you use our feedback form, we receive your message and category, and your name and email address only if you choose to provide them. Name and email are optional; only the message is required. If you email us, we receive the information in your email. We use this information to respond to you, address reported issues, and improve the site. We retain feedback for up to 12 months and then delete it, unless a longer period is required by law. Feedback is delivered to us by email.
          </p>
        </section>

        <section>
          <h2>Browser storage</h2>
          <p>
            Our generators run in your browser. What you type into the generators is processed in your browser and is not sent to our servers. Saved results and your cookie choice are stored in your browser&apos;s local storage on your device and are not sent to our server by the tools. The cookie-choice record is stored so the site can remember whether you accepted or declined. You can delete this information through your browser settings or, where available, the Clear option in a tool.
          </p>
        </section>

        <section>
          <h2>Cookies, analytics, and advertising</h2>
          <p>
            We use a cookie banner to record your analytics choice. Google Analytics 4 does not load before you choose, and does not load if you decline. Google AdSense code is present on the site, and for visitors in the European Economic Area, the United Kingdom, and Switzerland, personalised advertising is served only where consent is obtained through a Google-certified consent management platform integrated with the IAB Transparency and Consent Framework. Where consent is required by law, our legal basis for analytics and advertising cookies is your consent. We process feedback to respond to your request, and server logs for site operation and security.
          </p>
          <p className="mt-4">
            <strong>Google Analytics.</strong> We use Google Analytics 4 to measure site use. Google Analytics uses cookies and similar identifiers and may collect pages visited, device and browser type, IP address, and approximate location derived from your IP address. Google processes this information under its{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
              Privacy Policy
            </a>
            .
          </p>
          <p className="mt-4">
            <strong>Google AdSense.</strong> We may show ads through Google AdSense. As a result of ad serving, third parties may place and read cookies on your browser, or use web beacons, IP addresses, or other identifiers to collect information. Third-party vendors and ad networks serving ads through Google AdSense may also use cookies for personalised advertising; you can opt out through the links below:
          </p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.</li>
            <li>Google&apos;s use of advertising cookies enables Google and its partners to serve ads to users based on their visits to this site and other sites on the Internet.</li>
            <li>
              Users may opt out of personalised advertising through{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
                Google Ads Settings
              </a>{" "}
              or opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
                aboutads.info
              </a>
              .
            </li>
            <li>
              See{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">
                How Google uses information from sites or apps that use our services
              </a>
              .
            </li>
          </ul>
          <p className="mt-4">
            For visitors in the European Economic Area, the United Kingdom, and Switzerland, personalised advertising will be served only where consent is obtained through a Google-certified consent management platform integrated with the IAB Transparency and Consent Framework, as Google requires.
          </p>
          <p className="mt-4">
            You may block or delete cookies in your browser settings. Doing so does not prevent the generators from working.
          </p>
        </section>

        <section>
          <h2>Server logs</h2>
          <p>
            Our hosting provider, Hostinger, may process standard server-log information, including IP address, browser type, requested pages, and access times, to operate and secure the site.
          </p>
        </section>

        <section>
          <h2>International transfers</h2>
          <p>
            Google may process analytics and advertising information in the United States and other countries outside your country of residence, under Google&apos;s privacy policy linked above.
          </p>
        </section>

        <section>
          <h2>Sale and sharing of personal information</h2>
          <p>
            We do not sell personal information for money. Advertising cookies described above may be considered &quot;sharing&quot; for cross-context behavioural advertising under some US state privacy laws. You can opt out using the advertising links above.
          </p>
        </section>

        <section>
          <h2>Children</h2>
          <p>
            HeadcanonSpace is for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children under 13. A parent or guardian who believes a child has provided personal information to us may contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>{" "}
            to request its deletion.
          </p>
        </section>

        <section>
          <h2>Your choices and rights</h2>
          <p>
            You may decline cookies, change or withdraw your cookie consent at any time using the &quot;Cookie settings&quot; link in the footer, clear cookies and local storage in your browser, and use the advertising opt-out links above. Depending on where you live, you may have the right to access, correct, delete, restrict, or object to use of your personal information, to receive a copy of information you provided, to withdraw consent at any time (withdrawal does not affect processing already carried out), and to complain to your data protection authority. To exercise these rights, or to ask about feedback information you provided, contact{" "}
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            We may update this policy when our services or data practices change. The revised policy will be posted on this page with a new &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            HeadcanonSpace Team
            <br />
            <a href="mailto:hello@headcanonspace.com" className="underline hover:opacity-80">
              hello@headcanonspace.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
