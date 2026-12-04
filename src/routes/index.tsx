import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { CheckoutDialog } from "@/components/site/CheckoutDialog";
import { SamplePages } from "@/components/site/SamplePages";
import {
  About,
  Audience,
  BuySection,
  Chapters,
  ContentPlan,
  Faq,
  FinalCta,
  Footer,
  Framework,
  Hero,
  Intro,
  type InfoTopic,
} from "@/components/site/sections";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const TITLE = "The Creator Growth Playbook | Creator Monetisation Agency";
const DESCRIPTION =
  "Discover the Creator Growth Playbook, a practical Instagram workbook covering Trial Reels, content strategy, hooks, product videography and audience growth.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Placeholder notices: the seller's real policies and contact details replace these before launch.
const INFO: Record<InfoTopic, { title: string; text: string }> = {
  privacy: {
    title: "Privacy Policy",
    text: "This website is a demonstration. Details entered in the demo checkout are not stored or shared. The full privacy policy will be published here before the workbook goes on sale.",
  },
  terms: {
    title: "Terms & Conditions",
    text: "This website is a demonstration and no purchases can be made yet. The full terms and conditions of sale will be published here before the workbook goes on sale.",
  },
  contact: {
    title: "Contact",
    text: "Contact details for Creator Monetisation Agency will be added here before launch.",
  },
};

function Index() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [info, setInfo] = useState<InfoTopic | null>(null);
  const openCheckout = () => setCheckoutOpen(true);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader onBuy={openCheckout} />
      <main>
        <Hero onBuy={openCheckout} />
        <Intro />
        <Chapters />
        <SamplePages />
        <Framework />
        <ContentPlan />
        <Audience />
        <BuySection onBuy={openCheckout} />
        <About />
        <Faq />
        <FinalCta onBuy={openCheckout} />
      </main>
      <Footer onInfo={setInfo} />

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} onLegal={setInfo} />

      <Dialog open={info !== null} onOpenChange={(o) => !o && setInfo(null)}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md rounded-2xl bg-ivory sm:rounded-2xl">
          {info && (
            <>
              <DialogTitle className="display text-3xl">{INFO[info].title}</DialogTitle>
              <DialogDescription className="text-base leading-relaxed text-foreground/80">
                {INFO[info].text}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
