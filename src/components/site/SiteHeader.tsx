import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "What's Inside", href: "#inside" },
  { label: "Sample Pages", href: "#samples" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Wordmark({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`font-display font-semibold leading-none ${
        tone === "light" ? "text-ivory" : "text-wine"
      } ${className}`}
    >
      Creator Monetisation{" "}
      <span className={`italic ${tone === "light" ? "text-dusty-rose" : "text-burgundy"}`}>
        Agency
      </span>
    </span>
  );
}

export function SiteHeader({ onBuy }: { onBuy: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-linear-to-r from-wine via-burgundy to-wine shadow-soft">
      <div aria-hidden className="h-0.5 bg-linear-to-r from-transparent via-dusty-rose to-transparent" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#home" aria-label="Creator Monetisation Agency — home" className="min-w-0">
          <Wordmark tone="light" className="block truncate text-lg sm:text-xl" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-ivory/90 transition-colors hover:text-ivory"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-dusty-rose transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
          <Button variant="brandLight" size="lg" className="bg-pale-pink hover:bg-ivory" onClick={onBuy}>
            Get the Workbook
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-dusty-rose/60 text-ivory hover:bg-ivory/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ivory/15 bg-wine px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ivory/15 py-3.5 font-display text-xl text-ivory"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            variant="brandLight"
            size="xl"
            className="mt-5 w-full bg-pale-pink hover:bg-ivory"
            onClick={() => {
              setOpen(false);
              onBuy();
            }}
          >
            Get the Workbook
          </Button>
        </nav>
      )}
    </header>
  );
}
