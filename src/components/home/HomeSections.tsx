/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import type { CSSProperties } from "react";
import { BookChatLink } from "@/components/BookChatLink";
import { buttonVariants } from "@/components/ui/button";
import { ResourceAccordion } from "@/components/home/ResourceAccordion";
import { TestimonialStrip } from "@/components/home/TestimonialStrip";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { WhenVisible } from "@/components/motion/WhenVisible";
import { supportFaqs } from "@/content/supportFaq";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const proofItems = ["165+ clients", "Multicultural care professionals", "Melbourne-wide"];
const proofLoop = Array.from({ length: 10 }, () => proofItems).flat();

const steps = [
  {
    n: "1",
    title: "Listen",
    line: "We get to know the person, not just their care needs.",
  },
  {
    n: "2",
    title: "Connect",
    line: "We build the right team around each individual.",
  },
  {
    n: "3",
    title: "Advocate",
    line: "We manage, monitor and advocate as needs evolve.",
  },
];

const valueTiles = [
  {
    title: "Funding expertise",
    body: "Maximising available funding and identifying opportunities clients may not know exist.",
  },
  {
    title: "Industry knowledge",
    body: "Staying across legislative changes, funding rules and government reforms so families don’t have to.",
  },
  {
    title: "Established relationships",
    body: "Access to a carefully curated network of trusted care professionals.",
  },
  {
    title: "Advocacy",
    body: "Navigating reassessments, equipment requests and changing care needs.",
  },
  {
    title: "Behind-the-scenes coordination",
    body: "Managing schedules, budgets, service providers and unexpected changes.",
  },
  {
    title: "Personal accountability",
    body: "Knowing our clients as individuals, not reference numbers.",
  },
];

function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M5 12h12M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: supportFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function HomeSections() {
  const phone = site.phones[0];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section id="who-we-are" className="hero-section scroll-mt-28">
        <div className="min-[1200px]:hidden">
          <div className="hero-plum">
            <h1 className="hero-headline display">Navigating aged care shouldn’t be something you have to do alone.</h1>
          </div>
          <img
            src="/images/figma/hero-women.png"
            alt="A carer and an older woman laughing together."
            width={430}
            height={445}
            className="hero-mobile-photo"
          />
          <div className="page-wrap hero-mobile-rest">
            <p className="text-body text-purple">
              We help older Australians and their families navigate Support at Home, make the most of their funding and build a personalised team of care professionals around their individual needs.
            </p>
            <div className="hero-actions">
              <BookChatLink size="sm" className="h-11 min-h-11 px-5 text-[length:var(--text-ui)]">
                Book a chat
              </BookChatLink>
              <a
                href="#support-at-home-classifications"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-11 min-h-11 px-5 text-center text-[length:var(--text-ui)]")}
              >
                New to Support at Home
              </a>
            </div>
          </div>
        </div>
        <WhenVisible threshold={0.2} className="hero-play hidden min-[1200px]:block">
          <div className="page-wrap hero-grid">
            <h1 className="hero-headline hero-fade display text-purple">
              Navigating aged care shouldn’t be something you have to do alone.
            </h1>
            <div className="hero-visual">
              <div className="hero-in" style={{ "--from-x": "24px", "--from-y": "12px", "--d": "0.12s" } as CSSProperties}>
                <Image
                  src="/images/figma/hero-photo-collage@2x.png"
                  alt="Collage of families and carers: a daughter with her father, and a carer with an older woman at home."
                  width={1026}
                  height={1034}
                  priority
                  sizes="480px"
                  className="h-auto w-full"
                />
              </div>
            </div>
            <p className="hero-lead hero-fade text-body text-purple">
              We help older Australians and their families navigate Support at Home, make the most of their funding and build a personalised team of care professionals around their individual needs.
            </p>
            <div className="hero-actions hero-fade-late">
              <BookChatLink size="sm" className="h-11 min-h-11 px-5 text-[length:var(--text-ui)]">
                Book a chat
              </BookChatLink>
              <a
                href="#support-at-home-classifications"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "h-11 min-h-11 px-5 text-center text-[length:var(--text-ui)]",
                )}
              >
                New to Support at Home
              </a>
            </div>
          </div>
        </WhenVisible>
      </section>

      <section className="proof-band" aria-label="At a glance">
        <div className="proof-marquee">
          <div className="proof-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="proof-seq" aria-hidden={copy === 1 ? true : undefined}>
                {proofLoop.map((item, index) => (
                  <li key={`${copy}-${index}`}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="our-story" className="scroll-mt-28 bg-lavender py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-purple">
              Everybody has a Margherita.
            </h2>
          </Reveal>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(280px,46%)_minmax(0,1fr)] lg:gap-16">
            <WhenVisible threshold={0.3} className="mother-play">
              <div className="mother-frame mx-auto w-full">
                <img
                  src="/images/figma/photo-margherita.png"
                  alt="Margherita, smiling in her kitchen as she cooks."
                  width={537}
                  height={517}
                  className="mother-photo"
                />
                <p className="mother-caption">
                  My mother
                  <br />
                  Margherita.
                </p>
              </div>
            </WhenVisible>
            <Reveal delay={80} className="space-y-5 text-body text-purple">
              <p>
                My beautiful mother Margherita, was diagnosed with dementia at 65. Nothing can prepare you for this news or the arduous road ahead.
              </p>
              <p>
                I became the person making calls, asking questions and speaking up for my parents. I was also working and raising three young children.
              </p>
              <p>
                I learned how hard it can be to find help that truly fits someone’s life — especially in an overly complicated system that wasn’t designed for them.
              </p>
              <p>I started Si Care Solutions because I’ve been there and want to help your family through it.</p>
              <p>
                What began as a deeply personal experience has grown into a dedicated aged care management business, supporting families across Melbourne.
              </p>
              <p>
                Today, we combine firsthand understanding with extensive knowledge of the aged care system, a carefully curated network of professionals and a genuine commitment to getting care right.
              </p>
            </Reveal>
          </div>
          <Reveal delay={80}>
            <blockquote className="signature signature-tight mx-auto mt-14 text-center md:mt-20">
              Because behind every assessment, funding and care plan is someone’s Margherita.
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section id="approach" className="scroll-mt-28 bg-white py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-purple">
              Beyond their immediate needs
            </h2>
          </Reveal>
          <Reveal delay={70} className="mx-auto mt-8 max-w-[46rem] space-y-5 text-center text-body text-purple">
            <p>Anyone can arrange a service. Finding the right person to walk through someone’s front door is something entirely different.</p>
            <p>
              I want to know the person. What do they enjoy? What matters to them? Who would they feel comfortable welcoming into their home?
            </p>
            <p>
              For some families, speaking their native language makes all the difference. For others, it’s finding someone who understands a daily routine, a family tradition or a strong wish to stay independent.
            </p>
            <p>I listen first, then help build care around the person you know and love.</p>
          </Reveal>
          <WhenVisible as="ul" threshold={0.2} className="stagger-list mt-12 grid list-none grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.n} className="process-card stagger-rise min-w-0" style={{ "--i": index } as CSSProperties}>
                <span className="process-bar" aria-hidden />
                <span className="process-num" aria-hidden>
                  {step.n}
                </span>
                <h3>{step.title}</h3>
                <p>{step.line}</p>
                <Arrow className="process-arrow" />
              </li>
            ))}
            <li className="stagger-rise flex min-w-0" style={{ "--i": 3 } as CSSProperties}>
              <BookChatLink
                variant="blob"
                size="none"
                className="process-card process-card-action h-full w-full whitespace-normal"
                aria-label="Book a chat"
              >
                <span className="process-bar" aria-hidden />
                <h3>Book a chat</h3>
              </BookChatLink>
            </li>
          </WhenVisible>
        </div>
      </section>

      <section id="value" className="bg-lavender py-16 md:py-28" aria-labelledby="value-heading">
        <div className="page-wrap">
          <Reveal>
            <h2 id="value-heading" className="display text-center text-purple">
              Beyond the price list
            </h2>
            <p className="mx-auto mt-5 max-w-[36rem] text-center text-h3 font-bold text-purple">
              Not all aged care management is created equal.
            </p>
            <p className="mx-auto mt-5 max-w-[40rem] text-center text-body text-purple">
              A lower price does not always mean better value. We stay close to the funding so every dollar is spent with care, on the support that will actually help. The aim is the best possible care for the person you love.
            </p>
          </Reveal>
          <WhenVisible as="ul" threshold={0.2} className="stagger-list mt-12 grid list-none grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {valueTiles.map((tile, index) => (
              <li key={tile.title} className="value-tile stagger-rise" style={{ "--i": index } as CSSProperties}>
                <span className="process-bar" aria-hidden />
                <h3>{tile.title}</h3>
                <p>{tile.body}</p>
              </li>
            ))}
          </WhenVisible>
        </div>
      </section>

      <section className="bg-white py-16 md:py-28" aria-labelledby="kind-words">
        <div className="page-wrap">
          <Reveal>
            <h2 id="kind-words" className="display text-center text-purple">
              Kind words and happy families
            </h2>
          </Reveal>
        </div>
        <WhenVisible threshold={0.15} className="mt-10">
          <TestimonialStrip />
        </WhenVisible>
      </section>

      <section id="resources" className="scroll-mt-28 bg-lavender py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-purple">Helpful resources</h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mx-auto mt-5 max-w-[40rem] text-center text-body text-purple">
              Wherever you are in the process, we can start with a conversation. You don’t need to have it all figured out before you call.
            </p>
          </Reveal>
          <div id="faq" className="scroll-mt-28 mt-10">
            <ResourceAccordion />
          </div>
        </div>
      </section>

      <section id="lets-talk" className="bg-white py-16 md:py-28">
        <div className="page-wrap grid items-center gap-12 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-16">
          <WhenVisible threshold={0.25} className="play-slide talk-art art relative mx-auto w-full max-w-[500px]">
            <div className="slide-piece talk-blob-top" style={{ "--from-x": "24px", "--from-y": "-16px", "--d": "0.05s" } as CSSProperties}>
              <Parallax speed={0.04} className="h-full w-full">
                <div className="h-full w-full origin-center rotate-180 -scale-y-100">
                  <img src="/images/figma/blob-contact-shape-1.svg" alt="" className="art-shape h-full w-full" />
                </div>
              </Parallax>
            </div>
            <div className="slide-piece talk-photo" style={{ "--from-x": "-24px", "--from-y": "12px", "--d": "0.14s" } as CSSProperties}>
              <Parallax speed={0.06} className="w-full">
                <img
                  src="/images/figma/photo-contact-care.png"
                  alt="A carer rests a hand on the shoulder of a smiling older man."
                  className="h-auto w-full"
                />
              </Parallax>
            </div>
            <div className="slide-piece talk-blob-bottom" style={{ "--from-x": "-12px", "--from-y": "28px", "--d": "0.22s" } as CSSProperties}>
              <Parallax speed={0.03} className="w-full">
                <div className="-rotate-[6deg]">
                  <img src="/images/figma/blob-contact-shape-2.svg" alt="" className="art-shape w-full" />
                </div>
              </Parallax>
            </div>
          </WhenVisible>
          <WhenVisible threshold={0.25}>
            <h2 className="display leading-[1.12] text-purple">
              Let’s talk about
              <br />
              your Margherita
            </h2>
            <p className="mt-8 max-w-[36rem] text-body text-purple">
              I’d love to hear about the person you love and the help they need. You can ask questions, talk through your options and see whether Si Care is the right fit.
            </p>
            <div className="mt-6">
              <BookChatLink size="sm" className="h-11 min-h-11 px-5 text-[length:var(--text-ui)]">
                Book an introductory chat
              </BookChatLink>
            </div>
            <p className="text-body mt-5 text-purple">
              Prefer to speak directly?{" "}
              <a className="font-bold underline underline-offset-4" href={`tel:${phone.tel}`}>
                Give us a call.
              </a>
            </p>
          </WhenVisible>
        </div>
      </section>
    </>
  );
}
