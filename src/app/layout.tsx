import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CookieConsent from "@/components/CookieConsent";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-sans",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://headcanonspace.com"),
  title: "Character Headcanon Generator — Free, Instant & Any Fandom",
  description:
    "Free character headcanon generator for fanfiction writers, roleplayers, and fandom fans. Build backstories, quirks, and relationships for any character instantly. No signup.",
  icons: {
    icon: "/icon.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Character Headcanon Generator — Free, Instant & Any Fandom",
    description: "Free character headcanon generator for fanfiction writers, roleplayers, and fandom fans. Build backstories, quirks, and relationships for any character instantly. No signup.",
    url: "https://headcanonspace.com/",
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
    title: "Character Headcanon Generator — Free & Instant",
    description: "Free character headcanon generator for fanfiction writers and fandom fans. Build backstories and quirks for any character instantly.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
  verification: {
    google: "KGPWNRciCiabEXW-jn-HLECz6mOaZcjLA8OcNugXziw",
    other: {
      "p:domain_verify": "5f1da198f4a7bcd237fb79b58d14891d",
      "google-adsense-account": "ca-pub-9911214835467438",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9911214835467438"
          crossOrigin="anonymous"
        />
      </head>

      <body className={`${dmSans.variable} ${dmSerif.variable} min-h-screen flex flex-col`} style={{ fontFamily: "var(--font-sans)" }}>
        <Navbar />
        <CookieConsent />

        {/* -- Main ------------------------------------- */}
        <main className="flex-1">{children}</main>

        {/* -- Footer ----------------------------------- */}
        <footer className="mt-24" style={{ background: "#0a0e1a", color: "rgba(255,255,255,0.5)" }}>
          <div className="mx-auto max-w-[1120px] px-6 pt-14 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

              {/* Brand Col */}
              <div>
                <p className="text-xl mb-3" style={{ fontFamily: "var(--font-serif)", color: "#fff" }}>
                  HeadcanonSpace
                </p>
                <p className="text-sm leading-relaxed max-w-[280px]">
                  Explore different types of headcanon generators to create unique
                  ideas for characters, relationships, and scenarios instantly.
                </p>
                <p className="mt-4 text-[13px]" style={{ color: "rgba(255,255,255,0.3)" }}>Designed for storytelling and fan creativity.</p>
              </div>

              {/* Tools Col */}
              <div>
                <p className="text-[11px] font-medium tracking-[2px] uppercase mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>Generators</p>
                <ul className="flex flex-col gap-2.5">
                  <li>
                    <Link href="/" className="text-sm hover:text-white transition-colors">Headcanon Generator</Link>
                  </li>
                  <li>
                    <Link href="/character-headcanon-generator/" className="text-sm hover:text-white transition-colors">Character Generator</Link>
                  </li>
                  <li>
                    <Link href="/oc-headcanon-generator/" className="text-sm hover:text-white transition-colors">OC Generator</Link>
                  </li>
                  <li>
                    <Link href="/relationship-headcanon-generator/" className="text-sm hover:text-white transition-colors">Relationship Generator</Link>
                  </li>
                  <li>
                    <Link href="/friendship-headcanon-generator/" className="text-sm hover:text-white transition-colors">Friendship Generator</Link>
                  </li>
                  <li>
                    <Link href="/sibling-headcanon-generator/" className="text-sm hover:text-white transition-colors">Sibling Generator</Link>
                  </li>
                  <li>
                    <Link href="/scenario-headcanon-generator/" className="text-sm hover:text-white transition-colors">Scenario Generator</Link>
                  </li>
                  <li>
                    <Link href="/random-headcanon-generator/" className="text-sm hover:text-white transition-colors">Random Generator</Link>
                  </li>
                </ul>
              </div>

              {/* Legal Col */}
              <div>
                <p className="text-[11px] font-medium tracking-[2px] uppercase mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>Legal &amp; Contact</p>
                <ul className="flex flex-col gap-2.5">
                  <li>
                    <Link href="/blog/" className="text-sm hover:text-white transition-colors">Blog Guides</Link>
                  </li>
                  <li>
                    <Link href="/about/" className="text-sm hover:text-white transition-colors">About Us</Link>
                  </li>
                  <li>
                    <Link href="/contact/" className="text-sm hover:text-white transition-colors">Contact</Link>
                  </li>
                  <li>
                    <Link href="/feedback/" className="text-sm hover:text-white transition-colors">Feedback</Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy/" className="text-sm hover:text-white transition-colors">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link href="/terms-of-service/" className="text-sm hover:text-white transition-colors">Terms of Service</Link>
                  </li>
                  <li>
                    <Link href="/disclaimer/" className="text-sm hover:text-white transition-colors">Disclaimer</Link>
                  </li>
                  <li>
                    <Link href="/dmca/" className="text-sm hover:text-white transition-colors">DMCA / Copyright Policy</Link>
                  </li>
                  <li>
                    <CookieSettingsButton />
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Copyright */}
            <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px]" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <p>© {new Date().getFullYear()} HeadcanonSpace. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
