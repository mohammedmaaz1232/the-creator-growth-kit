import {
  BarChart3,
  CalendarDays,
  Camera,
  Check,
  Compass,
  Lightbulb,
  PenLine,
  Repeat,
  Search,
  Sparkles,
  Target,
  Video,
  type LucideIcon,
} from "lucide-react";

import bookAsset from "@/assets/playbook-book.jpg.asset.json";
import creatorAsset from "@/assets/playbook-creator.jpg.asset.json";
import deskAsset from "@/assets/playbook-desk.jpg.asset.json";
import heroAsset from "@/assets/playbook-hero.jpg.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PRODUCT, formatPrice } from "@/lib/product";

import { NAV_LINKS, Wordmark } from "./SiteHeader";

type BuyProps = { onBuy: () => void };

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-4 text-4xl text-balance sm:text-5xl">{title}</h2>
      {text && (
        <p className="mt-5 text-base leading-relaxed text-foreground/80 sm:text-lg">{text}</p>
      )}
    </div>
  );
}

export function Hero({ onBuy }: BuyProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-linear-to-b from-blush to-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow">The Creator Growth Collection</p>
          <h2 className="display mt-5 text-[2.75rem] text-balance sm:text-6xl lg:text-[4.25rem]">
            Create Better Content.{" "}
            <span className="italic text-burgundy">Grow Your Audience.</span> Build With Purpose.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            A practical Instagram growth workbook designed to help content creators develop stronger
            content ideas, experiment with Trial Reels, write engaging hooks and build a consistent
            content strategy.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Create content with a clear strategy.",
              "Experiment with Trial Reels and learn what works.",
              "Build a repeatable weekly content system.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[0.95rem] text-foreground/90">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-dusty-rose text-wine">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="brand" size="xl" onClick={onBuy}>
              Buy the Workbook
            </Button>
            <Button variant="brandOutline" size="xl" asChild>
              <a href="#inside">Explore the Content</a>
            </Button>
          </div>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-burgundy/90">
            Digital Workbook • Instant Access After Purchase • Practical Creator Resources
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden
            className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border border-dusty-rose sm:-right-6 sm:-top-6"
          />
          <img
            src={heroAsset.url}
            alt="The Creator Growth Playbook workbook standing on a desk beside open planner pages, a smartphone on a tripod and pink flowers"
            width={1152}
            height={1440}
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-paper"
          />
          <div className="absolute -bottom-5 left-4 rounded-2xl bg-ivory px-5 py-4 shadow-soft sm:-left-6">
            <p className="font-display text-2xl font-semibold leading-none text-wine">
              7 chapters
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-burgundy">
              Digital PDF workbook
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PILLARS: { n: string; title: string; text: string; icon: LucideIcon }[] = [
  {
    n: "01",
    title: "Strategy",
    text: "Understand your audience and create content with purpose.",
    icon: Target,
  },
  { n: "02", title: "Content", text: "Develop stronger ideas, hooks and formats.", icon: Lightbulb },
  {
    n: "03",
    title: "Consistency",
    text: "Build a realistic weekly publishing routine.",
    icon: CalendarDays,
  },
  {
    n: "04",
    title: "Performance",
    text: "Review your results and improve your next posts.",
    icon: BarChart3,
  },
];

export function Intro() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What You Will Achieve"
          title="A Clearer Way to Grow as a Creator"
          text="You do not need to post randomly or constantly guess what your audience wants. You need a repeatable system for planning, creating, testing and improving your content."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ n, title, text, icon: Icon }) => (
            <li
              key={n}
              className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-dusty-rose hover:shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-blush text-burgundy transition-colors group-hover:bg-pale-pink">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-display text-3xl font-semibold italic text-dusty-rose">
                  {n}
                </span>
              </div>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-wine">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-foreground/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CHAPTERS: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "The Creator Growth Foundation",
    text: "Understand your audience, positioning, content goals and the foundations of a sustainable Instagram strategy.",
    icon: Compass,
  },
  {
    title: "Instagram Trial Reels",
    text: "Learn how to experiment with content, test different ideas and evaluate performance before deciding what to publish more widely.",
    icon: Video,
  },
  {
    title: "Content Ideas That Connect",
    text: "Develop useful, relatable and engaging content ideas using audience questions, common problems, storytelling and content themes.",
    icon: Lightbulb,
  },
  {
    title: "The Power of Hooks and Captions",
    text: "Explore curiosity hooks, problem-based hooks, benefit-driven hooks, storytelling openings, captions and calls to action.",
    icon: PenLine,
  },
  {
    title: "Product Videography and Visual Storytelling",
    text: "Explore simple product presentation, filming angles, natural lighting, framing, backgrounds and visual storytelling techniques.",
    icon: Camera,
  },
  {
    title: "Instagram Insights and Performance",
    text: "Understand reach, views, engagement, saves, shares and profile activity. Learn how to use performance observations to improve content decisions.",
    icon: BarChart3,
  },
  {
    title: "Your Weekly Creator Growth System",
    text: "Bring everything together with a repeatable seven-day content plan, weekly review and practical creator workflow.",
    icon: Repeat,
  },
];

export function Chapters() {
  return (
    <section id="inside" className="bg-paper pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-t border-border pt-20 sm:pt-28">
          <SectionHeading
            eyebrow="What's Inside"
            title="Everything You Need to Build a Stronger Creator Strategy"
          />
        </div>
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map(({ title, text, icon: Icon }, i) => (
            <li
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-dusty-rose hover:shadow-soft"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="eyebrow">Chapter</p>
                  <p className="font-display text-6xl font-semibold leading-none text-rose-red">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-blush text-burgundy">
                  <Icon className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className="display mt-6 text-2xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/80">{text}</p>
            </li>
          ))}
          <li className="relative min-h-64 overflow-hidden rounded-2xl md:col-span-2" aria-hidden>
            <img
              src={deskAsset.url}
              alt=""
              width={1472}
              height={1104}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </li>
        </ol>
      </div>
    </section>
  );
}

const STEPS: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Discover", text: "Understand your audience and their interests.", icon: Search },
  { title: "Plan", text: "Choose your content themes and ideas.", icon: CalendarDays },
  { title: "Create", text: "Develop engaging posts, Reels and stories.", icon: Sparkles },
  { title: "Review", text: "Study performance and improve your next content.", icon: BarChart3 },
];

export function Framework() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Creator Growth Framework"
          title="A Simple System. A More Intentional Creator Routine."
        />
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-10 hidden border-t border-dashed border-dusty-rose lg:block"
          />
          {STEPS.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="relative text-center">
              <span className="relative mx-auto flex size-20 items-center justify-center rounded-full border border-dusty-rose bg-blush text-burgundy shadow-soft">
                <Icon className="size-7" aria-hidden />
              </span>
              <p className="mt-6 font-display text-xl font-semibold italic text-rose-red">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-sm font-semibold uppercase tracking-[0.22em] text-wine">
                {title}
              </h3>
              <p className="mx-auto mt-3 max-w-56 leading-relaxed text-foreground/80">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const DAYS = [
  { type: "Educate", text: "Share a helpful educational tip." },
  { type: "Reel", text: "Publish a relatable Reel addressing a common audience problem." },
  { type: "Process", text: "Share a behind-the-scenes process." },
  { type: "Product", text: "Create a product or service-focused visual post." },
  { type: "Story", text: "Tell a personal or brand story." },
  { type: "Q&A", text: "Answer a frequently asked audience question." },
  { type: "Review", text: "Review results and engage with your audience." },
];

export function ContentPlan() {
  return (
    <section className="bg-petal py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Seven-Day Content Plan"
          title="Your First Seven Days of Strategic Content"
        />
        <ol className="mt-12 overflow-hidden rounded-2xl border border-pale-pink shadow-soft">
          {DAYS.map((day, i) => (
            <li
              key={day.type}
              className={`grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-4 px-5 py-5 transition-colors hover:bg-pale-pink sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:px-8 ${
                i % 2 === 0 ? "bg-ivory" : "bg-blush"
              }`}
            >
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Day
                </p>
                <p className="font-display text-4xl font-semibold leading-none text-wine">
                  {i + 1}
                </p>
              </div>
              <p className="min-w-0 text-base leading-relaxed text-foreground/90">{day.text}</p>
              <span className="hidden rounded-full border border-dusty-rose px-3 py-1 text-xs font-semibold uppercase tracking-wider text-burgundy sm:inline-block">
                {day.type}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const AUDIENCE = [
  "Instagram content creators.",
  "Influencers and personal brands.",
  "Small business owners creating social content.",
  "Product-focused creators.",
  "Beginners who want a clearer content strategy.",
  "Established creators who want a more organised workflow.",
];

export function Audience() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={creatorAsset.url}
          alt="A content creator setting up a smartphone on a tripod to film products in a bright blush-toned studio"
          width={1152}
          height={1440}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-paper"
        />
        <div>
          <p className="eyebrow">Who This Workbook Is For</p>
          <h2 className="display mt-4 text-4xl text-balance sm:text-5xl">
            Designed for Creators Who Want to Grow With Purpose
          </h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {AUDIENCE.map((item) => (
              <li key={item} className="flex items-center gap-4 py-3.5 text-foreground/90">
                <span className="size-1.5 shrink-0 rounded-full bg-rose-red" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-7 leading-relaxed text-foreground/80">
            Whether you are developing your content approach or improving an existing strategy, this
            workbook provides practical ideas and structured guidance to help you make more
            intentional content decisions.
          </p>
        </div>
      </div>
    </section>
  );
}

const INCLUDED = [
  "Seven educational chapters.",
  "Trial Reels strategy.",
  "Content idea frameworks.",
  "Hook and caption examples.",
  "Product videography guidance.",
  "Seven-day content calendar.",
  "Performance review framework.",
  "Daily creator checklist.",
  "Weekly growth review.",
];

export function BuySection({ onBuy }: BuyProps) {
  return (
    <section id="buy" className="relative isolate overflow-hidden bg-opening pt-16 pb-28 sm:pt-24 sm:pb-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-fade" />
      <div
        aria-hidden
        className="absolute -left-40 top-10 -z-10 size-[34rem] rounded-full border border-ivory/10"
      />
      <div
        aria-hidden
        className="absolute -left-24 top-28 -z-10 size-[26rem] rounded-full border border-dusty-rose/20"
      />
      <Sparkles aria-hidden className="absolute right-[8%] top-10 -z-10 size-6 text-dusty-rose/60" />
      <Sparkles aria-hidden className="absolute bottom-40 left-[46%] -z-10 size-4 text-pale-pink/50" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[14rem] rounded-b-[2rem] border border-dusty-rose/50"
          />
          <img
            src={bookAsset.url}
            alt="The Creator Growth Playbook hardcover workbook mockup"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="animate-float-soft relative aspect-[4/5] w-full rounded-t-[14rem] rounded-b-[2rem] object-cover shadow-paper ring-1 ring-ivory/20"
          />
          <div className="absolute -right-2 top-6 grid size-28 place-items-center rounded-full bg-ivory shadow-paper sm:-right-8 sm:size-32">
            <svg aria-hidden viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full">
              <defs>
                <path id="seal-ring" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
              </defs>
              <text className="fill-burgundy text-[8.4px] font-semibold uppercase tracking-[0.2em]">
                <textPath href="#seal-ring">Digital PDF workbook • Seven chapters •</textPath>
              </text>
            </svg>
            <span aria-hidden className="font-display text-3xl font-semibold text-wine sm:text-4xl">
              {formatPrice()}
            </span>
          </div>
        </div>
        <div className="rounded-[2rem] bg-ivory p-7 shadow-paper ring-1 ring-ivory/40 animate-in fade-in slide-in-from-bottom-8 duration-1000 sm:p-10">
          <p className="eyebrow">The Workbook</p>
          <h1 className="display mt-3 text-4xl uppercase tracking-wide sm:text-[2.75rem]">
            {PRODUCT.name}
          </h1>
          <p className="mt-3 font-display text-xl italic text-burgundy">{PRODUCT.subtitle}.</p>

          <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-foreground/90">
                <Check className="mt-1 size-4 shrink-0 text-rose-red" strokeWidth={2.5} aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <dl className="mt-7 space-y-2 border-t border-border pt-6 text-sm">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold uppercase tracking-wider text-burgundy">
                Format
              </dt>
              <dd>{PRODUCT.format}.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold uppercase tracking-wider text-burgundy">
                Delivery
              </dt>
              <dd>{PRODUCT.delivery}.</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <p className="font-display text-6xl font-semibold leading-none text-wine">
              <span className="sr-only">Price: </span>
              {formatPrice()}
            </p>
            <Button variant="brand" size="xl" className="min-w-48 grow sm:grow-0" onClick={onBuy}>
              Buy Now
            </Button>
          </div>
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-burgundy/90">
            Secure checkout • Digital product • Access instructions by email
          </p>
        </div>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-12 w-full text-blush sm:h-20"
      >
        <path fill="currentColor" d="M0,60 C240,110 480,0 720,36 C960,72 1200,96 1440,30 L1440,90 L0,90 Z" />
      </svg>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="eyebrow">About</p>
        <p className="mt-5 font-display text-3xl font-semibold text-burgundy sm:text-4xl">
          Creator Monetisation <span className="italic">Agency</span>
        </p>
        <div className="mx-auto mt-6 h-px w-16 bg-dusty-rose" />
        <h2 className="display mt-8 text-4xl text-balance sm:text-5xl">
          Thoughtful Digital Products. Practical Creator Education.
        </h2>
        <p className="mt-7 text-base leading-relaxed text-foreground/80 sm:text-lg">
          Creator Monetisation Agency develops structured digital products and educational resources
          designed to help creators organise their knowledge, communicate their expertise and build
          valuable digital offerings.
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
          Our approach combines clear educational content, thoughtful design and practical
          digital-product experiences.
        </p>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "What is the Creator Growth Playbook?",
    a: "It is a digital educational workbook covering Instagram content strategy, Trial Reels, hooks, content planning and performance review.",
  },
  { q: "Is this a physical book?", a: "No. It is a digital PDF workbook." },
  {
    q: "Who should use it?",
    a: "Instagram creators, influencers, personal brands and small businesses that want a more structured content strategy.",
  },
  {
    q: "What topics are covered?",
    a: "Seven chapters covering creator growth foundations, Trial Reels, content ideas, hooks and captions, product videography, Instagram insights and weekly planning.",
  },
  {
    q: "How do I access the workbook?",
    a: "After a successful purchase, follow the secure access instructions provided on the confirmation page and by email.",
  },
  {
    q: "Does it guarantee Instagram growth?",
    a: "No. It provides practical educational guidance and frameworks. Results depend on the creator's content, audience, consistency and other factors.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-petal py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="FAQ" title="Questions, Answered" />
        <Accordion type="single" collapsible className="mt-12 rounded-2xl bg-ivory px-6 shadow-soft sm:px-9">
          {FAQS.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border last:border-b-0">
              <AccordionTrigger className="py-6 font-display text-xl font-semibold text-wine hover:no-underline sm:text-2xl">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-foreground/80">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta({ onBuy }: BuyProps) {
  return (
    <section className="bg-gradient-rose">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.08] text-balance text-ivory sm:text-5xl lg:text-6xl">
            Your Next Chapter as a More Intentional Creator Starts Here.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory">
            Plan better. Create with purpose. Learn from your content. Build a strategy you can
            repeat.
          </p>
          <Button variant="brandLight" size="xl" className="mt-9 h-auto min-h-12 whitespace-normal py-3" onClick={onBuy}>
            Get the Creator Growth Playbook
          </Button>
        </div>
        <img
          src={bookAsset.url}
          alt="The Creator Growth Playbook workbook"
          width={1024}
          height={1024}
          loading="lazy"
          className="mx-auto aspect-square w-full max-w-sm rounded-[2rem] object-cover shadow-paper"
        />
      </div>
    </section>
  );
}

export type InfoTopic = "privacy" | "terms" | "contact";

export function Footer({ onInfo }: { onInfo: (topic: InfoTopic) => void }) {
  const linkClass =
    "cursor-pointer text-left text-sm text-ivory/85 transition-colors hover:text-ivory";
  return (
    <footer className="bg-wine text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Wordmark tone="light" className="text-2xl" />
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ivory/80">
              The Creator Growth Playbook
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button type="button" className={linkClass} onClick={() => onInfo("privacy")}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => onInfo("terms")}>
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" className={linkClass} onClick={() => onInfo("contact")}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-ivory/15 pt-6 text-sm text-ivory/75">
          © 2026 Creator Monetisation Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
