import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Headcanon vs Canon vs Fanfiction Explained",
  description:
    "Learn the difference between headcanon, canon, fanon, fanfiction, AU, and jossed ideas, with plain examples for fanfic writers and OC creators.",
  alternates: {
    canonical: "https://headcanonspace.com/blog/headcanon-vs-canon/",
  },
  openGraph: {
    title: "Headcanon vs Canon vs Fanfiction Explained",
    description:
      "Learn the difference between headcanon, canon, fanon, fanfiction, AU, and jossed ideas, with plain examples for fanfic writers and OC creators.",
    url: "https://headcanonspace.com/blog/headcanon-vs-canon/",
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
    title: "Headcanon vs Canon vs Fanfiction Explained",
    description:
      "Learn the difference between headcanon, canon, fanon, fanfiction, AU, and jossed ideas, with plain examples for fanfic writers and OC creators.",
    images: [
      {
        url: "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        alt: "HeadcanonSpace - Free Headcanon Generators and Writing Guides",
      },
    ],
  },
};

export default function HeadcanonVsCanonPage() {
  const faqs = [
    {
      question: "Is a headcanon canon?",
      answer:
        "No. A headcanon is your own idea about a character or story. Canon is what the official work shows or states. Mira is team captain in canon. Your idea that she keeps a spare hair tie for Theo is headcanon.",
    },
    {
      question: "What is the difference between headcanon and fanon?",
      answer:
        "Scale is the difference. Headcanon belongs to one fan or a small group. Fanon is shared by many fans and repeated in fic, art, and posts. Neither is official. Sana as group medic can start as headcanon, then become fanon.",
    },
    {
      question: "Can a headcanon become canon?",
      answer:
        "Yes, but only if creators confirm it in official material or a clear creator statement. Fan repeats do not make it canon. If a later episode shows Theo sailing every summer, that detail moves from fan idea to canon fact.",
    },
    {
      question: "Is fanfiction the same as headcanon?",
      answer:
        "No. Headcanon is an idea. Fanfiction is a written story. One headcanon can sit inside a fic, post, or note. Eli hates cold rooms is headcanon. A full scene where Eli gets snowed in with Sana is fanfiction.",
    },
    {
      question: "What is the difference between fanfiction and fanon?",
      answer:
        "Fanfiction is a story a fan writes. Fanon is a shared fan idea many people repeat. A fic can use fanon, but one fic does not make fanon. Fanon grows when many fans keep using the same detail.",
    },
    {
      question: "Is a headcanon the same as an AU?",
      answer:
        "No. A headcanon fills a gap and leaves canon in place. An AU changes the world or key facts on purpose. Theo saving Mira a seat is headcanon. Mira running a coffee shop in a modern city is AU.",
    },
    {
      question: "Can you have headcanons about original characters?",
      answer:
        "Yes. For your own OC, headcanons help you find habits, fears, comforts, and voice. If you adopt one into your story notes, it becomes canon for your OC. Sana keeping mint tea can start as an idea, then become a fixed detail.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://headcanonspace.com/blog/headcanon-vs-canon/#article",
        headline: "Headcanon vs Canon vs Fanfiction Explained",
        description:
          "Learn the difference between headcanon, canon, fanon, fanfiction, AU, and jossed ideas, with plain examples for fanfic writers and OC creators.",
        author: {
          "@type": "Organization",
          name: "HeadcanonSpace Team",
          url: "https://headcanonspace.com/about/",
        },
        publisher: {
          "@type": "Organization",
          name: "HeadcanonSpace",
        },
        datePublished: "2026-05-27",
        dateModified: "2026-12-22",
        mainEntityOfPage: "https://headcanonspace.com/blog/headcanon-vs-canon/",
        url: "https://headcanonspace.com/blog/headcanon-vs-canon/",
        image:
          "https://headcanonspace.com/assets/og-headcanonspace-1200x630.png",
        inLanguage: "en",
        articleSection: "Fandom Culture",
      },
      {
        "@type": "FAQPage",
        "@id": "https://headcanonspace.com/blog/headcanon-vs-canon/#faq",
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
            name: "Headcanon vs Canon vs Fanfiction Explained",
            item: "https://headcanonspace.com/blog/headcanon-vs-canon/",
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
            <svg
              className="w-3 h-3 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="3"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blog
          </Link>
        </div>

        {/* Two-Column Hero with Image */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="max-w-[720px]">
            <div className="space-y-4">
              <p className="text-[10px] font-extrabold tracking-[2.5px] uppercase text-[var(--color-primary)]">
                Fandom Culture
              </p>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-[var(--color-text)]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Headcanon vs Canon vs Fanfiction Explained
              </h1>

              <p className="text-[var(--color-text-muted)] text-base sm:text-lg leading-relaxed max-w-xl">
                A headcanon is a fan idea. Canon is an official story fact.
                Fanfiction is a written story by a fan. Fanon is a fan idea
                shared by many people. Jossed means new canon proves an older
                fan idea wrong. These five labels help you sort fact, reading,
                and story before you post.
              </p>
            </div>

            {/* Author / Date Info */}
            <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)] font-medium pt-4 mt-5 border-t border-[var(--color-border)] max-w-md">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold shrink-0 font-serif">
                HT
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-bold text-[var(--color-text)]">
                  By{" "}
                  <Link
                    href="/about/"
                    className="underline decoration-slate-300 hover:text-[var(--color-primary)] hover:decoration-[var(--color-primary)] transition-colors"
                  >
                    HeadcanonSpace Team
                  </Link>
                </span>
                <span className="text-slate-300">&bull;</span>
                <span>
                  Published May 27, 2026 &middot; Updated December 22, 2026
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative w-full aspect-[1200/630] rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 ring-4 ring-indigo-50/50 group">
            <div className="absolute inset-0 bg-indigo-900/5 mix-blend-multiply z-10 rounded-3xl" />
            <img
              src="/images/blog/headcanon-vs-canon.svg"
              alt="Conceptual illustration of Canon, Headcanon, and Fanfiction"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Main Article Content Container (Narrow, Readable Layout) */}
      <article className="mx-auto max-w-[740px] px-6 pb-20 relative">
        {/* What Is a Headcanon? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What Is a Headcanon?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A headcanon is your own reading of a character, pair, place, or past
            event. It fills a gap that canon leaves open. It can fit canon well,
            but canon does not state it. For a shorter start, read{" "}
            <Link
              href="/blog/what-is-a-headcanon/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              what a headcanon means
            </Link>{" "}
            before you compare terms.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Say canon shows Mira as team captain. It never says how she calms
            down before a match. You think she ties and reties her shoes twice.
            That shoe habit is your headcanon. It does not break a known fact.
            It adds a small detail that feels true for your version of Mira.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A fan theory is not the same thing. A theory argues from clues and
            asks to be proved right or wrong. A headcanon needs no proof. Theory
            says Sana sent the note because she was alone in the room. Headcanon
            says Sana writes short notes when she feels nervous. One claim hunts
            for proof. The other claim shapes voice and mood.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            How do you make one? Start with one canon fact. Ask what the story
            leaves open. Add one small detail that fits the person. Canon says
            Theo speaks little. Your idea says Theo shows care by fixing
            Mira&apos;s bag strap before she asks. The detail is small, clear,
            and easy to use in a scene.
          </p>
        </section>

        {/* What Is Canon? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What Is Canon?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Canon is the official story material that fans treat as fact for
            that world. It can come from a book, show, film, game, comic, or
            clear creator note.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            If the show says Mira is captain, that role is canon. If a game file
            says Eli fears deep water, that fear is canon for that game path. If
            a creator post confirms Sana&apos;s birthday, many fans will treat
            that date as canon too. Source and context still matter. A joke
            post, old draft, or deleted scene may not hold the same weight.
          </p>
        </section>

        {/* What Is Fanfiction? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What Is Fanfiction?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fanfiction is a story written by a fan. It uses known characters,
            places, or worlds, or it builds a new tale from them. An idea alone
            is not fanfiction. Eli hates cold rooms is an idea. A scene where
            Eli and Sana get stuck in a snow cabin is fanfiction. The first line
            can live in a post or note. The scene has place, action, speech, and
            change.
          </p>
        </section>

        {/* What Is Fanon? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What Is Fanon?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fanon is a fan idea shared by many fans. It has little or no base in
            canon, yet fans repeat it so often that new fans may think it is
            fact.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            One writer says Sana always carries mint tea. Other writers copy the
            trait. Artists draw the same cup. Soon readers expect Sana to offer
            tea in hard scenes. That shared habit is fanon. It still is not
            canon.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Scale is the key point. Your private idea is headcanon. A shared
            fandom habit is fanon. Neither label makes the idea official. Both
            labels can still help a story feel warm and known to readers.
          </p>
        </section>

        {/* A Side-by-Side Comparison */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">A Side-by-Side Comparison</h2>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            What&apos;s the Difference Between Canon and Headcanon?
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Canon comes from the creator or official source. Headcanon comes
            from one fan. Canon is a shared fact for the story. Headcanon is
            personal reading. If the show never says Sana likes mint tea, that
            detail is not canon.
          </p>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            Canon
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Canon answers this question. What did the source show or state? Mira
            leads the team. Theo joined in spring. Sana passed the exam. Eli
            broke his arm last year. These facts set the floor for fan work.
          </p>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            Headcanon
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Headcanon answers this question. What do I believe in the gaps? Mira
            hums before a match. Theo keeps spare gloves for friends. Sana
            writes notes when nervous. Eli counts exits in new rooms. These
            ideas add inner life.
          </p>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            Fanfiction
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fanfiction answers this question. What story did a fan write? A snow
            cabin scene, a first date scene, a fix it scene, and a coffee shop
            AU are all fanfiction when a fan writes them as story text.
          </p>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            Fanon
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fanon answers this question. What idea does the fandom repeat? Sana
            as group medic is fanon if many fans use it and canon never states
            it. Shared use gives it weight with readers, not official status.
          </p>

          <h3 className="text-lg font-bold text-[var(--color-text)] pt-2">
            Jossed
          </h3>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Jossed answers this question. Did new canon prove the old idea
            wrong? If you thought Eli never learned to swim, and later canon
            shows Eli winning a school swim race, your old idea is jossed.
          </p>

          <div className="overflow-x-auto my-6 rounded-2xl border border-[var(--color-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-slate-50">
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Term</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Who makes it</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Official</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-muted)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Canon</td>
                  <td className="py-3 px-4">Creator or source</td>
                  <td className="py-3 px-4">Yes</td>
                  <td className="py-3 px-4">Mira is team captain</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Headcanon</td>
                  <td className="py-3 px-4">One fan</td>
                  <td className="py-3 px-4">No</td>
                  <td className="py-3 px-4">Mira ties her shoes twice</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Fanon</td>
                  <td className="py-3 px-4">Many fans</td>
                  <td className="py-3 px-4">No</td>
                  <td className="py-3 px-4">Sana is group medic</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Fanfiction</td>
                  <td className="py-3 px-4">Fan writer</td>
                  <td className="py-3 px-4">No</td>
                  <td className="py-3 px-4">Eli snow cabin scene</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Jossed</td>
                  <td className="py-3 px-4">New canon</td>
                  <td className="py-3 px-4">Proves idea wrong</td>
                  <td className="py-3 px-4">Eli wins a swim race</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* How Do They Interact? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">How Do They Interact?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Ideas move. A private idea can spread and become fanon. A fanon
            trait can enter many fics. A creator can later confirm a fan idea in
            official material. A later reveal can also joss the same idea.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Fan repeats alone do not make an idea canon. Official material or a
            clear creator note must confirm it first.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            What does headcanon accepted mean? It means a fan likes your idea
            and adopts it. It does not make the idea canon. If many fans adopt
            and repeat it, the idea may grow into fanon over time.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Can an idea contradict canon? Yes, but label it with care. Mira
            humming before a match fills a gap. Mira never joined the team
            breaks a stated fact. The second idea works better as AU or canon
            change. Readers can enjoy both paths when the label is clear.
          </p>

          <div className="overflow-x-auto my-6 rounded-2xl border border-[var(--color-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-slate-50">
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Step</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">What happens</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Label</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-muted)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">1</td>
                  <td className="py-3 px-4">You add a small gap detail</td>
                  <td className="py-3 px-4">Headcanon</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">2</td>
                  <td className="py-3 px-4">Many fans repeat the detail</td>
                  <td className="py-3 px-4">Fanon</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">3</td>
                  <td className="py-3 px-4">You write a full scene</td>
                  <td className="py-3 px-4">Fanfiction</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">4</td>
                  <td className="py-3 px-4">Source confirms the detail</td>
                  <td className="py-3 px-4">Canon</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">5</td>
                  <td className="py-3 px-4">Source proves it wrong</td>
                  <td className="py-3 px-4">Jossed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* What Does Jossed Mean? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What Does Jossed Mean?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Jossed means new canon proves a fan idea, theory, or fic base wrong.
            The term came from Buffy fandom. New canon can make older fan work
            clash with the source.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            You thought Theo hated boats. Later canon shows Theo sailing each
            summer with his uncle. Your boat fear idea is jossed. You have
            three clean choices. Change the idea to fit new canon. Keep it in an
            AU. Drop it and write a new trait.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Getting jossed is common in open canon. It does not mean your old
            fic was bad. It means the source moved. A canon cutoff note protects
            older work. It tells readers which facts you had when you wrote the
            scene.
          </p>
        </section>

        {/* What About Ship Headcanons? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">What About Ship Headcanons?</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A ship headcanon is your idea about a pair. It can be romantic,
            platonic, or like family if you label it. Canon ship means the
            source confirms the bond in that form. Mira and Theo sharing earbuds
            can be ship headcanon. It is not proof by itself.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Ship words need care. Shipping often means romance. Fans also use
            platonic ship, friendship ship, and BroTP for close friends.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Say which bond you mean. Sana and Eli as loyal siblings is platonic.
            Mira and Theo dating after the final match is romantic ship
            headcanon. Clear words help readers find the right fic and avoid tag
            fights.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            For pair prompts, use the{" "}
            <Link
              href="/relationship-headcanon-generator/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              relationship headcanon generator
            </Link>{" "}
            and keep lines that fit known facts. Edit names, pronouns, and tone
            before you post.
          </p>
        </section>

        {/* Can You Have Headcanons About Original Characters? */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Can You Have Headcanons About Original Characters?
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Yes. For your own OC, ideas help you find habits, fears, comforts,
            and voice. Sana may keep mint tea in her bag. Eli may count exits in
            new rooms. These traits make scenes feel lived in.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            You can adopt an idea into your OC notes. Check old scenes first.
            This sets canon for your character only, not for another
            creator&apos;s work.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            For fresh OC traits, try the{" "}
            <Link
              href="/character-headcanon-generator/"
              className="underline decoration-indigo-300 hover:decoration-[var(--color-primary)] transition-all font-semibold text-[var(--color-primary)]"
            >
              character headcanon generator
            </Link>{" "}
            and save only lines that match voice, age, place, and past events.
          </p>
        </section>

        {/* Headcanon Examples by Type */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">Headcanon Examples by Type</h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Examples teach faster than labels alone. Use one small action, one
            clear trait, and one scene use. A strong line gives a writer a
            moment to write, not just a trait word.
          </p>

          <div className="overflow-x-auto my-6 rounded-2xl border border-[var(--color-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-slate-50">
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Type</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Example</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Scene use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-muted)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Character</td>
                  <td className="py-3 px-4">Mira labels each charger</td>
                  <td className="py-3 px-4">Shows care and control</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Relationship</td>
                  <td className="py-3 px-4">Theo saves Mira a seat</td>
                  <td className="py-3 px-4">Shows quiet trust</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Friendship</td>
                  <td className="py-3 px-4">Sana sends memes at 2am</td>
                  <td className="py-3 px-4">Shows late night bond</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Sibling</td>
                  <td className="py-3 px-4">Eli steals Sana&apos;s fries</td>
                  <td className="py-3 px-4">Shows teasing love</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Hurt and comfort</td>
                  <td className="py-3 px-4">Theo brings water after a nightmare</td>
                  <td className="py-3 px-4">Shows care after fear</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">AU</td>
                  <td className="py-3 px-4">Mira runs a coffee shop</td>
                  <td className="py-3 px-4">Shows new world rules</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Found family</td>
                  <td className="py-3 px-4">Sana cooks soup for the whole flat</td>
                  <td className="py-3 px-4">Shows chosen home</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">School</td>
                  <td className="py-3 px-4">Eli keeps spare pens for class</td>
                  <td className="py-3 px-4">Shows kind habit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* How to Use a Headcanon Generator Without Breaking Canon */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            How to Use a Headcanon Generator Without Breaking Canon
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            A generator gives prompt lines. It does not know your fandom facts.
            You must check each line against canon, voice, and tags.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step one. Pick character and pronouns.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step two. Pick tone and type.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step three. Generate a few lines.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step four. Keep lines that fit known facts.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step five. Edit one detail to match your story.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Step six. Turn the best line into a scene prompt.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Worked sample. Input is Theo, pronouns he/him, soft tone,
            relationship type. Output line says Theo saves Mira a seat. Canon
            check says Theo and Mira share a class. Edit adds one detail. Theo
            puts his bag on the chair and moves it when Mira enters. Scene
            prompt asks what Mira says when she sees the saved seat.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            HeadcanonSpace uses curated templates, not AI. Results come from
            written prompt lines and your choices. Lines can repeat over time,
            and the tool cannot check your fandom facts. Treat each result as an
            idea, not a fact. This honest limit helps you stay in control of
            canon fit.
          </p>

          <div className="overflow-x-auto my-6 rounded-2xl border border-[var(--color-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-slate-50">
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Tone</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Best use</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Sample</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Avoid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-muted)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Soft</td>
                  <td className="py-3 px-4">Warm bond scenes</td>
                  <td className="py-3 px-4">Mira leaves Theo the last warm roll</td>
                  <td className="py-3 px-4">Too sweet for a tense scene</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Dark</td>
                  <td className="py-3 px-4">Fear or loss scenes</td>
                  <td className="py-3 px-4">Sana keeps a light on after bad dreams</td>
                  <td className="py-3 px-4">Pain with no care after</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Funny</td>
                  <td className="py-3 px-4">Light posts and chat scenes</td>
                  <td className="py-3 px-4">Eli names every house plant after a rival</td>
                  <td className="py-3 px-4">Joke that breaks voice</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Emotional</td>
                  <td className="py-3 px-4">Hurt and comfort scenes</td>
                  <td className="py-3 px-4">Mira sits near Theo and says little</td>
                  <td className="py-3 px-4">Big speech too soon</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Chaotic</td>
                  <td className="py-3 px-4">Playful group scenes</td>
                  <td className="py-3 px-4">Sana starts a soup contest at midnight</td>
                  <td className="py-3 px-4">Noise with no clear trait</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Headcanon Generator vs AI Headcanon Generator */}
        <section className="space-y-4 mb-10">
          <h2 className="section__h2 mb-4">
            Headcanon Generator vs AI Headcanon Generator
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Some tools use AI. Some tools use written templates. The label
            matters because cost, control, and canon risk can change.
          </p>

          <div className="overflow-x-auto my-6 rounded-2xl border border-[var(--color-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-slate-50">
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Point</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">Template tool</th>
                  <th className="py-3 px-4 font-bold text-[var(--color-text)]">AI tool</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text-muted)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Cost</td>
                  <td className="py-3 px-4">Often free</td>
                  <td className="py-3 px-4">May need credits</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Account</td>
                  <td className="py-3 px-4">Often no account</td>
                  <td className="py-3 px-4">May need account</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Control</td>
                  <td className="py-3 px-4">Pick tone and type</td>
                  <td className="py-3 px-4">Prompt can drift</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Canon risk</td>
                  <td className="py-3 px-4">You check each line</td>
                  <td className="py-3 px-4">Text can state false facts</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Repeat lines</td>
                  <td className="py-3 px-4">Can repeat over time</td>
                  <td className="py-3 px-4">Can sound fresh but wrong</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[var(--color-text)]">Best use</td>
                  <td className="py-3 px-4">Fast prompts</td>
                  <td className="py-3 px-4">Long draft help</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Check price and account rules on each tool before you rely on it. AI
            text can sound sure and still be wrong. It can invent a birthday,
            job, or past event. Check source facts before you post. Template
            lines can repeat, but they are easier to scan and edit.
          </p>
        </section>

        {/* FAQ Section */}
        <section className="space-y-4 mb-10 border-t border-[var(--color-border)] pt-12 mt-16">
          <h2 className="section__h2 text-center mb-4">
            Frequently Asked Questions
          </h2>

          <FaqAccordion items={faqs} />
        </section>

        {/* Premium Final Conversion Banner */}
        <div
          className="mt-16 p-8 sm:p-10 rounded-3xl text-white relative overflow-hidden shadow-lg border"
          style={{
            background: "#0f1524",
            borderColor: "rgba(99,102,241,0.15)",
          }}
        >
          {/* Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--color-primary)]" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-1">
              <span className="text-[9px] font-extrabold tracking-[2.5px] uppercase text-indigo-400 block mb-2">
                Start Creating
              </span>
              <h3
                className="text-2xl sm:text-3xl font-extrabold text-white"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Ready to build your own headcanons?
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
                Use canon for facts, headcanon for your own reading, and fanon
                only when you know the fandom shares the idea. To turn one idea
                into prompts, try the{" "}
                <Link
                  href="/character-headcanon-generator/"
                  className="underline text-indigo-300 hover:text-white transition-colors"
                >
                  character headcanon generator
                </Link>{" "}
                or the{" "}
                <Link
                  href="/relationship-headcanon-generator/"
                  className="underline text-indigo-300 hover:text-white transition-colors"
                >
                  relationship headcanon generator
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Related guides */}
        <section className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <h2 className="section__h2 mb-6">Related guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/blog/what-is-a-headcanon/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                What Is a Headcanon?
              </p>
            </Link>
            <Link
              href="/blog/how-to-write-headcanons/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                How to Write Headcanons
              </p>
            </Link>
            <Link
              href="/blog/relationship-headcanons/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                Relationship Headcanons
              </p>
            </Link>
            <Link
              href="/blog/headcanon-ideas/"
              className="group flex flex-col p-5 bg-white border border-[var(--color-border)] rounded-2xl transition-all duration-300 hover:border-[var(--color-border-med)] hover:shadow-md hover:-translate-y-1"
            >
              <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                50 Headcanon Ideas
              </p>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
