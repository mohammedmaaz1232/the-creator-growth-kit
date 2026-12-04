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
    <header className="sticky top-0 z-40 border-b border-border/70 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#home" aria-label="Creator Monetisation Agency — home" className="min-w-0">
          <Wordmark className="block truncate text-lg sm:text-xl" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-burgundy"
            >
              {link.label}
            </a>
          ))}
          <Button variant="brand" size="lg" onClick={onBuy}>
            Get the Workbook
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-wine lg:hidden"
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
          className="border-t border-border/70 bg-ivory px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3.5 font-display text-xl text-wine"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            variant="brand"
            size="xl"
            className="mt-5 w-full"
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
