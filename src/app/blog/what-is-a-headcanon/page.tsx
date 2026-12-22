import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "What Is a Headcanon? Meaning, Examples, Canon vs Fanon",
  description: "Learn what a headcanon means, see 5 clear examples, and understand how canon, headcanon, and fanon differ in fandom writing.",
  alternates: {
    canonical: "https://headcanonspace.com/blog/what-is-a-headcanon/",
  },
  openGraph: {
    title: "What Is a Headcanon? Meaning, Examples, Canon vs Fanon",
    description: "Learn what a headcanon means, see 5 clear examples, and understand how canon, headcanon, and fanon differ in fandom writing.",
    url: "https://headcanonspace.com/blog/what-is-a-headcanon/",
    siteName: "HeadcanonSpace",
    locale: "en_US",
    type: "article",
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
    title: "What Is a Headcanon? Meaning, Examples, Canon vs Fanon",
    description: "Learn what a headcanon means, see 5 clear examples, and understand how canon, headcanon, and fanon differ in fandom writing.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function WhatIsAHeadcanonPage() {
  const faqs = [
    {
      question: "What is a headcanon in simple words?",
      answer:
        "A headcanon is your personal idea about a character, relationship, or story world that canon has not officially confirmed. For example: Sana is quiet in canon, so your headcanon might explain what she writes in her notebook.",
    },
    {
      question: "Is headcanon the same as fanfiction?",
      answer:
        "No. A headcanon is usually a short idea or interpretation. Fanfiction is a complete story written by a fan. Many fanfiction scenes start from one headcanon and grow it into dialogue, action, and plot.",
    },
    {
      question: "Can a headcanon be wrong?",
      answer:
        "A canon-friendly headcanon expands canon. An AU headcanon reimagines it on purpose. New canon can also joss an idea by proving it wrong, so label which kind yours is.",
    },
    {
      question: "Can I use a headcanon generator for roleplay?",
      answer:
        "Yes. A generator gives quick motivations, emotional hooks, and scene starters before a session. Pick one idea, adjust it to your character, and let the other players react to it in the scene.",
    },
    {
      question: "What makes a headcanon feel believable?",
      answer:
        "Use this checklist: one specific behavior readers can see, one emotional reason behind it, and one clear scene. If any part is missing, the idea usually feels vague.",
    },
    {
      question: "What is fanon, and how is it different from a headcanon?",
      answer:
        "A headcanon belongs to one fan. Fanon is an idea many fans share, repeat, and treat as a common truth inside the fandom. Fanon is still fan-made and not official, even when it is very popular.",
    },
    {
      question: "Where does the word headcanon come from?",
      answer:
        'It joins "head," your own mind, with "canon," the official story. Fans used the word on LiveJournal by 2007, and short headcanon posts later spread widely on Tumblr.',
    },
    {
      question: "Is it headcanon or head cannon?",
      answer:
        'Use headcanon, one word. You may also see "head canon." Canon with one "n" means the official story, while a cannon with two n\'s is a weapon.',
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://headcanonspace.com/blog/what-is-a-headcanon/#article",
        headline: "What Is a Headcanon? Meaning, Examples, Canon vs Fanon",
        description:
          "Learn what a headcanon means, see 5 clear examples, and understand how canon, headcanon, and fanon differ in fandom writing.",
        datePublished: "2026-04-23",
        dateModified: "2026-12-20",
        author: {
          "@type": "Organization",
          name: "HeadcanonSpace Team",
          url: "https://headcanonspace.com/about/",
        },
        publisher: {
          "@type": "Organization",
          name: "HeadcanonSpace",
        },
        mainEntityOfPage:
          "https://headcanonspace.com/blog/what-is-a-headcanon/",
        url: "https://headcanonspace.com/blog/what-is-a-headcanon/",
        image: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        inLanguage: "en",
        articleSection: "Blog Guides",
      },
      {
        "@type": "FAQPage",
        "@id": "https://headcanonspace.com/blog/what-is-a-headcanon/#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://headcanonspace.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog Guides",
            item: "https://headcanonspace.com/blog/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "What Is a Headcanon?",
            item: "https://headcanonspace.com/blog/what-is-a-headcanon/",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section Container (Wide Layout) */}
      <section className="mx-auto max-w-[1100px] px-6 pt-6 pb-12 md:pt-12 md:pb-16 relative">
        {/* Back Link Button */}
        <div className="mb-8">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[9px] font-extrabold tracking-[1.5px] uppercase text-[var(--color-text-muted)] transition-all shadow-xs"
          >
            <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
        </div>

        {/* Two Column Split Hero */}
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-10 md:gap-16">
          {/* Left Column: Text Content */}
          <div className="flex-1 text-left space-y-5 flex flex-col justify-center pr-0 md:pr-8">
            <p className="text-[10px] font-extrabold tracking-[2.5px] uppercase text-[var(--color-primary)]">
              Fandom Culture
            </p>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              What Is a Headcanon?
            </h1>

            <p className="blog-meta">
              By{" "}
              <Link href="/about/" className="underline decoration-slate-300 hover:text-[var(--color-primary)] hover:decoration-[var(--color-primary)] transition-colors">
                HeadcanonSpace Team
              </Link>{" "}
              · Published April 23, 2026 · Updated December 20, 2026
            </p>

            <p className="text-[var(--color-text-muted)] text-base sm:text-lg leading-relaxed max-w-xl">
              New to fandom words? Start here, then use the idea in fanfiction, roleplay, or your own character notes.
            </p>
          </div>

          {/* Vertical Editorial Column Rule Separator on Desktop */}
          <div className="hidden md:block w-px bg-slate-100 self-stretch my-4" />

          {/* Right Column: Featured Image with Creative 3D Layer Offset */}
          <div className="flex-1 w-full max-w-[480px] flex items-center justify-center">
            <div className="relative w-full aspect-[1200/630]">
              {/* Creative 3D solid backing layer */}
              <div className="absolute -inset-2 bg-indigo-50 border border-indigo-100/50 rounded-3xl -z-10 transform translate-x-3 translate-y-3" />

              {/* Main image card wrapper */}
              <div className="w-full h-full relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-md flex items-center justify-center transition-all duration-300 hover:scale-[1.01] hover:shadow-lg">
                <img
                  src="/images/blog/what-is-a-headcanon.svg"
                  alt="Fandom Culture Illustration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Content Container (Narrow, Readable Layout) */}
      <article className="mx-auto max-w-[740px] px-6 pb-20 relative">

        {/* Intro Section - Editorial Callout Card */}
        <section className="relative border-l-4 border-[var(--color-primary)] bg-slate-50 p-6 sm:p-8 rounded-r-3xl rounded-l-md shadow-xs mb-12 transition-all hover:bg-slate-100/70">
          <p
            className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            A headcanon is your personal idea about a character, relationship, or story world that the official story has not confirmed. It is how you fill the gaps canon leaves open. When many fans share the same idea, it can grow into fanon, which this guide also explains.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Why fans use headcanons
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Canon is the official story. It tells you what happened, who said what, and which relationships are confirmed. A headcanon starts where that official information stops.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fans use headcanons to answer small questions the story never answers. Why does this character react that way? What habits do they have off-screen? How does this relationship work when no one else is watching?
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A canon-friendly headcanon fills a gap without breaking canon. If a character is always calm in public, your idea might be that she follows strict routines in private to stay calm. Some fans also use these ideas to reimagine canon in an AU (alternate universe).
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            This is why headcanons are so common in fanfiction and roleplay. They give a clear reason for what a character does in a scene.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Where does the word headcanon come from?
          </h2>
          <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] mb-2">
            Head + canon
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            The word joins two parts: &quot;head,&quot; meaning your own mind, and &quot;canon,&quot; meaning the official story. Put together, a headcanon is the version of the story that lives in your head.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fans were using the word on LiveJournal by 2007.{" "}
            <a
              href="https://www.dictionary.com/culture/slang/headcanon"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              Dictionary.com
            </a>{" "}
            records use since at least 2007, and{" "}
            <a
              href="https://fanlore.org/wiki/Headcanon"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              Fanlore
            </a>{" "}
            tracks its fandom history. Short headcanon posts later spread widely on Tumblr. Early records do not credit one single inventor.
          </p>
          <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] mb-2 pt-2">
            Headcanon or head cannon?
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Use headcanon, one word, with one &quot;n&quot; in canon. You may also see &quot;head canon,&quot; but &quot;head cannon&quot; with two n&apos;s is a spelling mistake. A cannon is a weapon. Canon, in fandom, means the official story.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Canon vs headcanon vs fanon
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            These words are close, but they are not the same. The examples use four invented characters: Mira, the team leader; Theo, her loyal friend; Sana, a quiet observer; and Eli, a confident speaker.
          </p>
          <div className="overflow-x-auto my-6">
            <table className="w-full border border-[var(--color-border)] text-left text-sm sm:text-base">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Word</th>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Meaning</th>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Official?</th>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Example</th>
                </tr>
              </thead>
              <tbody className="text-[var(--color-text-muted)]">
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2 font-semibold text-[var(--color-text)]">Canon</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">Facts from the official story</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">Yes</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">Canon says Mira is the team leader.</td>
                </tr>
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2 font-semibold text-[var(--color-text)]">Headcanon</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">One fan&apos;s personal idea, not confirmed</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">No</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">Your headcanon: Mira writes tomorrow&apos;s plan at night because she fears missing a detail.</td>
                </tr>
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2 font-semibold text-[var(--color-text)]">Fanon</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">An idea many fans in a community repeat</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">No</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">Many fans write Theo as a terrible cook, even though canon never said so.</td>
                </tr>
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2 font-semibold text-[var(--color-text)]">Fan theory</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">An evidence-based guess about a hidden fact or future reveal</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">No</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">A theory that Sana is secretly related to the villain.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Think of a headcanon as the bridge between canon facts and fan-made stories. You can keep it as a short idea, or grow it into a scene, a roleplay moment, or a full fanfiction arc. For the full comparison, read our guide to{" "}
            <Link
              href="/blog/headcanon-vs-canon/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              headcanon vs canon explained
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            How a headcanon becomes fanon, or gets jossed
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A headcanon starts with one fan. If other fans like it, they repeat it in posts, stories, and art. Over time, the idea can feel familiar inside one part of the fandom. That shared version is fanon. Fanon is still not official, even when many fans use it.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Canon can also end a headcanon. When new official content proves an idea wrong, fans say the headcanon was <strong>jossed</strong>. For example, if you believed Eli could not swim, and a new episode shows him swimming well, your headcanon is jossed. You can drop it, or keep it in an AU where it still works.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Sometimes creators later confirm a similar idea in the official story. Only the confirmed version then becomes canon. Until that happens, headcanon and fanon stay fan-made, no matter how loved they are.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Simple examples of headcanons
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Here are five simple examples. Each one adds a small, believable detail. If you want a longer list to spark ideas, see our{" "}
            <Link
              href="/blog/headcanon-ideas/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              50 headcanon ideas
            </Link>
            .
          </p>
          <ol className="list-decimal list-inside space-y-3 text-[var(--color-text-muted)] leading-relaxed pl-2">
            <li>Sana keeps a notebook of things she never says out loud, which is why she notices details other people miss.</li>
            <li>Mira and Theo text each other when they get home after a late mission.</li>
            <li>Eli sounds confident in group scenes, but he secretly rehearses difficult conversations because he is afraid of saying the wrong thing.</li>
            <li>In a school AU (alternate universe), Mira and Sana argue often, but they are the first to defend each other when outsiders criticize them.</li>
            <li>After a major canon event, Theo makes tea at the same time each night and listens to the same playlist to stay calm.</li>
          </ol>

          <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] pt-4 mb-2">
            Canon says, headcanon adds
          </h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full border border-[var(--color-border)] text-left text-sm sm:text-base">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Canon says</th>
                  <th className="border border-[var(--color-border)] px-4 py-2 font-bold text-[var(--color-text)]">Headcanon adds</th>
                </tr>
              </thead>
              <tbody className="text-[var(--color-text-muted)]">
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2">Mira leads the team.</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">She writes tomorrow&apos;s plan at night so no detail is missed.</td>
                </tr>
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2">Theo is loyal to his friends.</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">He keeps spare chargers and snacks for everyone, just in case.</td>
                </tr>
                <tr>
                  <td className="border border-[var(--color-border)] px-4 py-2">Sana notices small details.</td>
                  <td className="border border-[var(--color-border)] px-4 py-2">She remembers what each friend ordered months ago.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Notice the pattern. Canon gives a fact. The headcanon adds a reason, a habit, or a private moment behind that fact.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Types of headcanons
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Headcanons come in a few common types. One line each is enough here; the linked guides go deeper.
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--color-text-muted)] leading-relaxed pl-2">
            <li><strong className="text-[var(--color-text)]">Habit headcanons:</strong> small daily routines, like how a character makes tea or organizes a desk.</li>
            <li><strong className="text-[var(--color-text)]">Backstory headcanons:</strong> events from a character&apos;s past that canon never showed.</li>
            <li>
              <strong className="text-[var(--color-text)]">Relationship headcanons:</strong> how two characters act together in private. Our{" "}
              <Link
                href="/blog/relationship-headcanons/"
                className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
              >
                relationship headcanons guide
              </Link>{" "}
              covers ships and friendships in depth.
            </li>
            <li><strong className="text-[var(--color-text)]">Comfort headcanons:</strong> soft details that make a character feel safe, calm, or cared for.</li>
            <li><strong className="text-[var(--color-text)]">AU headcanons:</strong> AU means alternate universe, like a school or coffee-shop version of the cast.</li>
            <li>
              <strong className="text-[var(--color-text)]">OC headcanons:</strong> OC means original character, a character you created. Try the{" "}
              <Link
                href="/oc-headcanon-generator/"
                className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
              >
                OC headcanon generator
              </Link>{" "}
              for a starting point.
            </li>
            <li><strong className="text-[var(--color-text)]">Identity headcanons:</strong> personal readings of a fictional character&apos;s identity or background. Label them as your reading, not canon fact, and do not use them for real people.</li>
          </ul>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            How to write one, in short
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A strong headcanon has three parts. Start with one clear behavior. Add the emotional reason behind it. Then place it in a small scene where readers can see it happen.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Avoid two common mistakes: an idea so vague that readers cannot see it, and too many traits in one idea. That is the short version. For the full method with examples, follow our{" "}
            <Link
              href="/blog/how-to-write-headcanons/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              step-by-step guide to writing headcanons
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Where headcanons are used
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Headcanons are useful in many kinds of fandom writing:
          </p>
          <ul className="list-disc list-inside space-y-2 text-[var(--color-text-muted)] leading-relaxed pl-2">
            <li><strong className="text-[var(--color-text)]">Fanfiction planning:</strong> keep a character&apos;s behavior steady across chapters and avoid out-of-character scenes.</li>
            <li><strong className="text-[var(--color-text)]">Roleplay:</strong> create character hooks, dialogue tone, and conflict triggers before a session.</li>
            <li><strong className="text-[var(--color-text)]">Writing practice:</strong> turn one idea into a short scene or a dialogue exercise.</li>
          </ul>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            If you need focused ideas, try the{" "}
            <Link
              href="/character-headcanon-generator/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              character headcanon generator
            </Link>{" "}
            for personality depth. For two characters, use the{" "}
            <Link
              href="/relationship-headcanon-generator/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              relationship headcanon generator
            </Link>{" "}
            to see how they act together.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Sharing your headcanon: simple etiquette
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            In many fandom spaces, sharing is easy when you label your idea clearly. Say &quot;my headcanon is&quot; instead of presenting it as a canon fact. Tag your post with the right fandom and character names so the right fans can find it.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Respect other fans&apos; headcanons, even when yours is different. Two opposite headcanons can both be personal readings, but neither is canon unless the official story confirms it. If someone shows you canon proof that your idea was jossed, you can update it, move it to an AU, or keep it as your personal version. Just do not claim canon says something it does not.
          </p>
        </section>

        <section className="space-y-4 mb-10 border-t border-[var(--color-border)] pt-12 mt-16">
          <h2 className="section__h2 text-center mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] text-center max-w-md mx-auto mb-10">
            Got questions about what headcanons are and how to use them? Discover simple, straightforward answers to the most common questions below.
          </p>

          <FaqAccordion items={faqs} />
        </section>

        {/* Related guides */}
        <section className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <h2 className="section__h2 mb-6">Related guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/blog/how-to-write-headcanons/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">How to Write Headcanons</p>
            </Link>
            <Link
              href="/blog/headcanon-vs-canon/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">Headcanon vs Canon vs Fanfiction Explained</p>
            </Link>
            <Link
              href="/blog/headcanon-ideas/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">50 Headcanon Ideas for Any Character or Fandom</p>
            </Link>
            <Link
              href="/blog/relationship-headcanons/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">Relationship Headcanons</p>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
