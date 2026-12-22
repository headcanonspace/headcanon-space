import BlogListing from "@/components/BlogListing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - Writing Tips, Guides, & Tutorials",
  description: "Read HeadcanonSpace writing guides for character, relationship, friendship, sibling, and original character headcanons, with examples and prompts.",
  alternates: {
    canonical: "https://headcanonspace.com/blog/",
  },
  openGraph: {
    title: "Blog - Writing Tips, Guides, & Tutorials",
    description: "Read HeadcanonSpace writing guides for character, relationship, friendship, sibling, and original character headcanons, with examples and prompts.",
    url: "https://headcanonspace.com/blog/",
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
    title: "Blog - Writing Tips, Guides, & Tutorials",
    description: "Read HeadcanonSpace writing guides for character, relationship, friendship, sibling, and original character headcanons, with examples and prompts.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function BlogIndexPage() {
  return <BlogListing />;
}
