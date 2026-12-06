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

const typedLead = "for the people we ";
const typedLove = "love";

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

function Typed({ text, start }: { text: string; start: number }) {
  return (
    <>
      {Array.from(text).map((char, index) => (
        <span key={`${start}-${index}`} className="type-char" style={{ "--i": start + index } as CSSProperties}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </>
  );
}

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

      <section id="who-we-are" className="scroll-mt-28 bg-white pb-16 pt-8 md:pb-28 md:pt-16">
        <WhenVisible threshold={0.2} className="hero-play">
          <div className="page-wrap grid items-center gap-12 min-[1200px]:grid-cols-[minmax(0,640px)_minmax(280px,500px)] min-[1200px]:gap-16">
            <div className="hero-title-wrap max-w-[640px]">
              <h1 className="hero-title display text-purple">
                <span className="block">Independent</span>
                <span className="block">Care Management</span>
                <span className="type-line block whitespace-nowrap">
                  <Typed text={typedLead} start={0} />
                  <span className="relative inline-block">
                    <Typed text={typedLove} start={typedLead.length} />
                    <svg
                      className="hero-underline pointer-events-none absolute left-0 top-[88%] h-[0.42em] w-[112%]"
                      viewBox="0 0 142.12 11.343"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        pathLength="1"
                        d="M0.750102 6.02602C7.54057 5.00646 14.0281 3.7927 21.0922 3.50793C24.2827 3.37931 27.6753 3.22232 30.8675 3.41467C33.7176 3.5864 36.5226 4.64036 38.9206 5.45312C45.5885 7.71317 52.0187 9.15115 59.8911 8.23768C66.7459 7.44229 72.7697 5.30657 79.9539 5.30657C81.7706 5.30657 83.3459 5.32616 85.0045 5.81285C90.6784 7.47777 95.8247 8.72044 102.181 9.46342C110.285 10.4106 118.965 10.865 127.225 10.4227C131.756 10.18 136.639 9.40113 139.979 7.51823C142.215 6.25776 141.578 3.0684 139.328 1.94911C136.901 0.742203 134.476 0.75002 131.461 0.75002"
                        stroke="#40334F"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
              <p className="hero-fade mt-6 max-w-[36rem] font-sans text-[1.25rem] font-bold leading-snug text-purple md:text-[1.45rem]">
                Navigating aged care shouldn’t be something you have to do alone.
              </p>
              <p className="hero-fade mt-4 max-w-[38rem] text-[17px] leading-[1.6] text-purple md:text-[18px]">
                We help older Australians and their families navigate Support at Home, make the most of their funding and build a personalised team of care professionals around their individual needs.
              </p>
              <p className="hero-fade mt-6 text-[16px] font-bold leading-normal text-purple">
                Expert guidance. Personal relationships. Care that feels right.
              </p>
              <div className="hero-fade-late mt-6 flex flex-wrap gap-3">
                <BookChatLink>Book a chat</BookChatLink>
                <a
                  href="#support-at-home-classifications"
                  className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "max-w-full whitespace-normal text-center")}
                >
                  New to Support at Home
                </a>
              </div>
            </div>
            <div className="hero-stage art relative mx-auto aspect-[513/517] w-full max-w-[26rem] min-[1200px]:max-w-[500px]">
              <div className="hero-in absolute inset-0" style={{ "--from-x": "-28px", "--from-y": "18px", "--d": "0.08s" } as CSSProperties}>
                <Image
                  src="/images/figma/hero-photo-collage@2x.png"
                  alt=""
                  fill
                  aria-hidden
                  sizes="(min-width: 1200px) 500px, 90vw"
                  className="hero-mask-left object-contain"
                />
              </div>
              <div className="hero-in absolute inset-0" style={{ "--from-x": "20px", "--from-y": "24px", "--d": "0.16s" } as CSSProperties}>
                <Image
                  src="/images/figma/hero-photo-collage@2x.png"
                  alt=""
                  fill
                  aria-hidden
                  sizes="(min-width: 1200px) 500px, 90vw"
                  className="hero-mask-rose object-contain"
                />
              </div>
              <div className="hero-in absolute inset-0" style={{ "--from-x": "24px", "--from-y": "8px", "--d": "0.24s" } as CSSProperties}>
                <Parallax speed={0.05} className="relative h-full w-full">
                  <Image
                    src="/images/figma/hero-photo-collage@2x.png"
                    alt="Collage of families and carers: a daughter with her father, and a carer with an older woman at home."
                    fill
                    priority
                    sizes="(min-width: 1200px) 500px, 90vw"
                    className="object-contain"
                  />
                </Parallax>
              </div>
            </div>
          </div>
        </WhenVisible>
      </section>

      <section className="bg-lavender" aria-label="At a glance">
        <Reveal>
          <ul className="proof page-wrap">
            <li>165+ clients</li>
            <li>Multicultural care professionals</li>
            <li>Melbourne-wide</li>
          </ul>
        </Reveal>
      </section>

      <section id="our-story" className="scroll-mt-28 bg-lavender py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-[clamp(2.4rem,5vw,3.6rem)] text-purple">
              Everybody has a Margherita.
            </h2>
          </Reveal>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-16">
            <WhenVisible threshold={0.3} className="mother-play">
              <div className="mother-frame mx-auto w-full max-w-[560px]">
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
                <svg className="mother-squiggle mother-squiggle-short" viewBox="0 0 140 48" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="draw-stroke"
                    pathLength="1"
                    d="M22 14 C30 28 48 30 42 14 C36 2 10 4 18 16 C40 28 78 40 138 46"
                    fill="none"
                    stroke="#92C65A"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg className="mother-squiggle mother-squiggle-wide" viewBox="0 0 140 48" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="draw-stroke"
                    pathLength="1"
                    d="M22 14 C30 28 48 30 42 14 C36 2 10 4 18 16 C40 28 78 40 138 46"
                    fill="none"
                    stroke="#92C65A"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </WhenVisible>
            <Reveal delay={80} className="space-y-5 text-[17px] leading-[1.6] text-purple md:text-[18px]">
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
            <blockquote className="signature mx-auto mt-14 max-w-[46rem] text-center md:mt-20">
              Because behind every aged care assessment, every funding allocation and every care plan is someone’s Margherita.
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section id="approach" className="scroll-mt-28 bg-white py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-[clamp(2.4rem,5vw,3.6rem)] text-purple">
              Beyond their immediate needs
            </h2>
          </Reveal>
          <Reveal delay={70} className="mx-auto mt-8 max-w-[46rem] space-y-5 text-center text-[17px] leading-[1.6] text-purple md:text-[18px]">
            <p>Anyone can arrange a service. Finding the right person to walk through someone’s front door is something entirely different.</p>
            <p>
              I want to know the person. What do they enjoy? What matters to them? Who would they feel comfortable welcoming into their home?
            </p>
            <p>
              For some families, speaking their native language makes all the difference. For others, it’s finding someone who understands a daily routine, a family tradition or a strong wish to stay independent.
            </p>
            <p>I listen first, then help build care around the person you know and love.</p>
            <p>Good care is about what is delivered. Exceptional care is also about who delivers it.</p>
          </Reveal>
          <WhenVisible as="ul" threshold={0.2} className="stagger-list mt-12 grid list-none gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.n} className="process-card stagger-rise" style={{ "--i": index } as CSSProperties}>
                <span className="process-bar" aria-hidden />
                <span className="process-num" aria-hidden>
                  {step.n}
                </span>
                <h3>{step.title}</h3>
                <p>{step.line}</p>
                <Arrow className="process-arrow" />
              </li>
            ))}
            <li className="stagger-rise" style={{ "--i": 3 } as CSSProperties}>
              <BookChatLink variant="blob" size="none" className="process-card process-card-action" aria-label="Book a chat">
                <span className="process-bar" aria-hidden />
                <h3>Book a chat</h3>
                <p>Tell us about the person you love. We’ll take it from there.</p>
                <Arrow className="process-arrow process-arrow-green" />
              </BookChatLink>
            </li>
          </WhenVisible>
        </div>
      </section>

      <section id="value" className="bg-lavender py-16 md:py-28" aria-labelledby="value-heading">
        <div className="page-wrap">
          <Reveal>
            <h2 id="value-heading" className="display text-center text-[clamp(2.4rem,5vw,3.6rem)] text-purple">
              Look beyond the price list.
            </h2>
            <p className="mx-auto mt-5 max-w-[36rem] text-center text-[1.25rem] font-bold leading-snug text-purple">
              Not all aged care management is created equal.
            </p>
          </Reveal>
          <Reveal delay={70}>
            <div className="mx-auto mt-6 max-w-[44rem] space-y-4 text-center text-[17px] leading-[1.6] text-purple md:text-[18px]">
              <p>
                A price list tells you what a service costs, not the value of what you receive. Our work goes further than the visit itself.
              </p>
              <p>
                It includes industry knowledge, established relationships, carefully selected care teams, funding expertise, advocacy and the hours we invest behind the scenes.
              </p>
            </div>
          </Reveal>
          <WhenVisible as="ul" threshold={0.2} className="stagger-list mt-12 grid list-none gap-4 md:grid-cols-2 lg:grid-cols-3">
            {valueTiles.map((tile, index) => (
              <li key={tile.title} className="value-tile stagger-rise" style={{ "--i": index } as CSSProperties}>
                <span className="process-bar" aria-hidden />
                <h3>{tile.title}</h3>
                <p>{tile.body}</p>
              </li>
            ))}
          </WhenVisible>
          <Reveal delay={80}>
            <p className="signature mx-auto mt-14 max-w-[40rem] text-center text-[clamp(1.45rem,2.6vw,2rem)] md:mt-16">
              We don’t simply manage your funding. We bring the knowledge, relationships and expertise to make it work for you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-28" aria-labelledby="kind-words">
        <div className="page-wrap">
          <Reveal>
            <h2 id="kind-words" className="display text-center text-[clamp(2.4rem,5vw,3.6rem)] text-purple">
              Kind words and happy families
            </h2>
          </Reveal>
          <WhenVisible threshold={0.15} className="stagger-list mt-12">
            <TestimonialStrip />
          </WhenVisible>
        </div>
      </section>

      <section id="resources" className="scroll-mt-28 bg-lavender py-16 md:py-28">
        <div className="page-wrap">
          <Reveal>
            <h2 className="display text-center text-[clamp(2.4rem,5vw,3.6rem)] text-purple">Helpful resources</h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mx-auto mt-5 max-w-[40rem] text-center text-[17px] leading-[1.6] text-purple md:text-[18px]">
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
          <WhenVisible threshold={0.25} className="play-slide art relative mx-auto aspect-[535/471] w-full max-w-[500px]">
            <div className="slide-piece absolute right-0 top-0 h-full w-[53%]" style={{ "--from-x": "24px", "--from-y": "-16px", "--d": "0.05s" } as CSSProperties}>
              <Parallax speed={0.04} className="h-full w-full">
                <div className="h-full w-full origin-center rotate-180 -scale-y-100">
                  <img src="/images/figma/blob-contact-shape-1.svg" alt="" className="art-shape h-full w-full" />
                </div>
              </Parallax>
            </div>
            <div className="slide-piece absolute left-[2%] top-0 z-10 w-[80%]" style={{ "--from-x": "-24px", "--from-y": "12px", "--d": "0.14s" } as CSSProperties}>
              <Parallax speed={0.06} className="w-full">
                <img
                  src="/images/figma/photo-contact-care.png"
                  alt="A carer rests a hand on the shoulder of a smiling older man."
                  className="h-auto w-full"
                />
              </Parallax>
            </div>
            <div className="slide-piece absolute bottom-0 left-0 w-[72%]" style={{ "--from-x": "-12px", "--from-y": "28px", "--d": "0.22s" } as CSSProperties}>
              <Parallax speed={0.03} className="w-full">
                <div className="-rotate-[6deg]">
                  <img src="/images/figma/blob-contact-shape-2.svg" alt="" className="art-shape w-full" />
                </div>
              </Parallax>
            </div>
          </WhenVisible>
          <WhenVisible threshold={0.25} className="play-draw">
            <h2 className="display text-[clamp(2.4rem,5vw,3.6rem)] text-purple">
              Let’s talk about
              <br />
              <span className="relative inline-block">
                your Margherita
                <svg
                  className="pointer-events-none absolute left-[0.42em] top-[94%] h-[0.38em] w-[calc(100%-0.2em)]"
                  viewBox="0 0 477.176 19.0758"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="draw-stroke"
                    pathLength="1"
                    d="M0.75004 9.972C23.7202 8.10702 45.6655 5.88684 69.5612 5.36594C80.3539 5.13068 91.8301 4.8435 102.628 5.19535C112.269 5.50948 121.758 7.43736 129.869 8.92406C152.425 13.0581 174.176 15.6884 200.806 14.0175C223.994 12.5626 244.371 8.65599 268.673 8.65599C274.818 8.65599 280.147 8.69182 285.758 9.58207C304.951 12.6275 322.359 14.9006 343.861 16.2596C371.273 17.9922 400.635 18.8234 428.576 18.0143C443.904 17.5705 460.423 16.1457 471.721 12.7015C479.284 10.3959 477.129 4.56196 469.517 2.51457C461.673 -0.27154 473.55 4.30575 465 0.750196"
                    stroke="#40334F"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-8 max-w-[36rem] text-[17px] leading-[1.6] text-purple md:text-[18px]">
              I’d love to hear about the person you love and the help they need. You can ask questions, talk through your options and see whether Si Care is the right fit.
            </p>
            <p className="mt-6 text-[16px] font-bold text-purple">An introductory chat, no pressure.</p>
            <div className="mt-4">
              <BookChatLink>Book a chat</BookChatLink>
            </div>
            <p className="mt-5 text-[17px] leading-[1.6] text-purple">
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
