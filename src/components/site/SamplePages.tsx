import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type SamplePage = {
  kicker: string;
  title: string;
  intro: string;
  layout: "list" | "table" | "check" | "grid";
  items: { label: string; text?: string }[];
};

// Illustrative preview pages, drawn in code so every heading stays sharp at any size.
const PAGES: SamplePage[] = [
  {
    kicker: "Introduction",
    title: "Welcome to the Creator Growth Playbook",
    intro: "A practical workbook for planning, creating, testing and improving your content.",
    layout: "list",
    items: [
      { label: "Read", text: "one chapter at a time" },
      { label: "Write", text: "your answers in the prompts" },
      { label: "Test", text: "ideas before you scale them" },
      { label: "Review", text: "what you learn each week" },
    ],
  },
  {
    kicker: "Chapter 02",
    title: "Instagram Trial Reels Strategy",
    intro: "Use each test to answer one clear question about your content.",
    layout: "table",
    items: [
      { label: "Idea", text: "What are you testing?" },
      { label: "Hook", text: "Opening line or visual" },
      { label: "Format", text: "Length, style, sound" },
      { label: "Result", text: "What did you observe?" },
      { label: "Next", text: "Repeat, adjust or retire" },
    ],
  },
  {
    kicker: "Chapter 04",
    title: "The Five-Part Hook Formula",
    intro: "Build an opening that gives people a reason to keep watching.",
    layout: "list",
    items: [
      { label: "01", text: "Name the audience" },
      { label: "02", text: "State the problem" },
      { label: "03", text: "Open a curiosity gap" },
      { label: "04", text: "Promise a benefit" },
      { label: "05", text: "Invite them to stay" },
    ],
  },
  {
    kicker: "Chapter 03",
    title: "Content Pillars Framework",
    intro: "Choose the themes your content returns to every week.",
    layout: "grid",
    items: [
      { label: "Educate", text: "Tips and how-tos" },
      { label: "Relate", text: "Shared problems" },
      { label: "Show", text: "Process and product" },
      { label: "Story", text: "Personal and brand" },
    ],
  },
  {
    kicker: "Chapter 07",
    title: "Seven-Day Content Calendar",
    intro: "One clear content focus for each day of the week.",
    layout: "table",
    items: [
      { label: "Day 1", text: "Educational tip" },
      { label: "Day 2", text: "Relatable Reel" },
      { label: "Day 3", text: "Behind the scenes" },
      { label: "Day 4", text: "Product visual" },
      { label: "Day 5", text: "Story" },
      { label: "Day 6", text: "Audience question" },
      { label: "Day 7", text: "Review and engage" },
    ],
  },
  {
    kicker: "Chapter 06",
    title: "Instagram Performance Review",
    intro: "Record what you observe, then decide what to change.",
    layout: "table",
    items: [
      { label: "Reach", text: "Who saw it?" },
      { label: "Views", text: "How long did they stay?" },
      { label: "Saves", text: "Was it worth keeping?" },
      { label: "Shares", text: "Was it worth sending?" },
      { label: "Profile", text: "Did they want more?" },
    ],
  },
  {
    kicker: "Daily Tool",
    title: "Daily Creator Checklist",
    intro: "Small, repeatable actions that keep your routine moving.",
    layout: "check",
    items: [
      { label: "Plan today's content focus" },
      { label: "Write or refine one hook" },
      { label: "Film or edit one piece" },
      { label: "Reply to comments and messages" },
      { label: "Note one content idea" },
    ],
  },
  {
    kicker: "Weekly Tool",
    title: "Weekly Growth Review",
    intro: "Look back on the week and set your next focus.",
    layout: "list",
    items: [
      { label: "Worked", text: "What connected this week?" },
      { label: "Missed", text: "What fell flat, and why?" },
      { label: "Learned", text: "What will you repeat?" },
      { label: "Next", text: "One focus for next week" },
    ],
  },
];

/** Sizes are in container-query units so the same page scales from thumbnail to lightbox. */
function WorkbookPage({ page, number }: { page: SamplePage; number: number }) {
  return (
    <div className="@container aspect-[3/4] w-full overflow-hidden rounded-[1.2cqw] bg-ivory shadow-paper">
      <div className="flex h-full flex-col border-[1.6cqw] border-blush p-[6cqw]">
        <div className="flex items-center justify-between text-[2.9cqw] font-semibold uppercase tracking-[0.2em] text-burgundy">
          <span>{page.kicker}</span>
          <span>{String(number).padStart(2, "0")}</span>
        </div>
        <div className="mt-[3cqw] h-px bg-dusty-rose" />
        <h3 className="mt-[5cqw] font-display text-[9cqw] font-semibold leading-[1.02] text-wine">
          {page.title}
        </h3>
        <p className="mt-[3cqw] text-[3.9cqw] leading-snug text-ink/80">{page.intro}</p>

        <div className="mt-[5cqw] flex-1">
          {page.layout === "grid" && (
            <div className="grid grid-cols-2 gap-[2.5cqw]">
              {page.items.map((item) => (
                <div key={item.label} className="rounded-[2cqw] bg-blush p-[3.5cqw]">
                  <div className="font-display text-[5.4cqw] font-semibold text-burgundy">
                    {item.label}
                  </div>
                  <div className="mt-[1cqw] text-[3.5cqw] text-ink/80">{item.text}</div>
                </div>
              ))}
            </div>
          )}
          {page.layout === "table" && (
            <div className="overflow-hidden rounded-[2cqw] border border-pale-pink">
              {page.items.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-[3cqw] px-[3.5cqw] py-[1.9cqw] text-[3.6cqw] ${
                    i % 2 === 0 ? "bg-blush" : "bg-ivory"
                  }`}
                >
                  <span className="w-[18cqw] shrink-0 font-semibold uppercase tracking-wider text-burgundy">
                    {item.label}
                  </span>
                  <span className="text-ink/80">{item.text}</span>
                </div>
              ))}
            </div>
          )}
          {page.layout === "list" && (
            <ul className="space-y-[2.6cqw]">
              {page.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-baseline gap-[3cqw] border-b border-pale-pink pb-[2.2cqw]"
                >
                  <span className="w-[19cqw] shrink-0 font-display text-[5cqw] font-semibold italic text-rose-red">
                    {item.label}
                  </span>
                  <span className="text-[3.8cqw] text-ink/85">{item.text}</span>
                </li>
              ))}
            </ul>
          )}
          {page.layout === "check" && (
            <ul className="space-y-[3cqw]">
              {page.items.map((item) => (
                <li key={item.label} className="flex items-center gap-[3cqw] text-[3.9cqw] text-ink/85">
                  <span className="size-[4.2cqw] shrink-0 rounded-[0.8cqw] border-[0.4cqw] border-rose-red bg-ivory" />
                  {item.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-[3cqw] text-center text-[2.2cqw] font-semibold uppercase tracking-[0.25em] text-burgundy/80">
          Creator Monetisation Agency
        </div>
      </div>
    </div>
  );
}

export function SamplePages() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : PAGES[active];
  const step = (delta: number) =>
    setActive((i) => (i === null ? i : (i + delta + PAGES.length) % PAGES.length));

  return (
    <section id="samples" className="bg-petal py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Sample Pages</p>
          <h2 className="display mt-4 text-4xl sm:text-5xl">Take a Look Inside the Workbook</h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/80 sm:text-lg">
            Explore a preview of the practical pages, frameworks and planning tools included in the
            Creator Growth Playbook.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
          {PAGES.map((page, i) => (
            <li key={page.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open preview: ${page.title}`}
                className="group block w-full cursor-pointer rounded-lg text-left outline-hidden transition-transform duration-300 hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-blush"
              >
                <WorkbookPage page={page} number={i + 1} />
                <span className="mt-3 block text-center text-xs font-semibold uppercase tracking-[0.18em] text-burgundy opacity-80 group-hover:opacity-100">
                  View larger
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={current !== undefined} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent
          className="max-h-[95vh] w-[min(92vw,34rem)] max-w-none gap-4 overflow-y-auto border-0 bg-transparent p-0 shadow-none"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          {current && active !== null && (
            <>
              <DialogTitle className="sr-only">{current.title}</DialogTitle>
              <DialogDescription className="sr-only">
                Sample workbook page {active + 1} of {PAGES.length}
              </DialogDescription>
              <WorkbookPage page={current} number={active + 1} />
              <div className="flex items-center justify-between rounded-full bg-ivory px-2 py-1.5 text-wine shadow-soft">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous page"
                  className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-pale-pink"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="text-sm font-medium">
                  Page {active + 1} of {PAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next page"
                  className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-pale-pink"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
