import { CheckCircle2, Loader2, Lock, XCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import bookAsset from "@/assets/playbook-book.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PAYMENT_PROVIDER,
  PRODUCT,
  checkoutSchema,
  createDemoOrder,
  formatPrice,
  type Order,
} from "@/lib/product";

type Step = "form" | "processing" | "success" | "cancelled";
type Errors = { name?: string; email?: string };

function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-wine px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory">
      Demo mode
    </span>
  );
}

export function CheckoutDialog({
  open,
  onOpenChange,
  onLegal,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLegal: (topic: "privacy" | "terms") => void;
}) {
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [order, setOrder] = useState<Order | null>(null);
  const isDemo = PAYMENT_PROVIDER === "demo";
  const price = formatPrice();

  // Start a fresh checkout each time the dialog opens.
  useEffect(() => {
    if (open) {
      setStep("form");
      setErrors({});
      setOrder(null);
    }
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = checkoutSchema.safeParse({ name, email });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStep("processing");
    // Demo only: no payment is requested or taken. A real provider replaces this step
    // with a server-started and server-verified payment.
    const reference = Math.random().toString(36).slice(2, 8).toUpperCase();
    window.setTimeout(() => {
      setOrder(createDemoOrder(parsed.data, reference));
      setStep("success");
    }, 900);
  };

  const goToSamples = () => {
    onOpenChange(false);
    window.setTimeout(() => {
      document.getElementById("samples")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94vh] w-[calc(100vw-1.5rem)] max-w-2xl gap-0 overflow-y-auto rounded-2xl border-border bg-ivory p-0 sm:rounded-2xl">
        {(step === "form" || step === "processing") && (
          <form onSubmit={submit} noValidate className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-3 pr-8">
              <DialogTitle className="display text-3xl">Checkout</DialogTitle>
              {isDemo && <DemoBadge />}
            </div>
            <DialogDescription className="mt-2 text-sm text-muted-foreground">
              {isDemo
                ? "This is a demonstration checkout. No payment will be taken and no real order is created."
                : "Complete your details to continue to secure payment."}
            </DialogDescription>

            <div className="mt-6 flex gap-4 rounded-xl bg-blush p-4">
              <img
                src={bookAsset.url}
                alt="The Creator Growth Playbook workbook cover"
                width={96}
                height={96}
                loading="lazy"
                className="size-24 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold leading-tight text-wine">
                  {PRODUCT.name}
                </p>
                <p className="mt-1 text-sm text-foreground/80">{PRODUCT.subtitle}.</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-burgundy">
                  {PRODUCT.format}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="checkout-name">Full name</Label>
                <Input
                  id="checkout-name"
                  autoComplete="name"
                  value={name}
                  maxLength={100}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "checkout-name-error" : undefined}
                  className="mt-2 h-11 bg-card"
                />
                {errors.name && (
                  <p id="checkout-name-error" role="alert" className="mt-1.5 text-sm text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="checkout-email">Email address</Label>
                <Input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  maxLength={255}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "checkout-email-error" : undefined}
                  className="mt-2 h-11 bg-card"
                />
                {errors.email && (
                  <p id="checkout-email-error" role="alert" className="mt-1.5 text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-dashed border-dusty-rose bg-card p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-wine">
                <Lock className="size-4" aria-hidden /> Secure payment
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Payment details will appear here once a payment provider is connected. Nothing is
                charged in this demo.
              </p>
            </div>

            <dl className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-foreground/80">{PRODUCT.name} × 1</dt>
                <dd className="font-medium">{price}</dd>
              </div>
              <div className="flex justify-between font-display text-2xl font-semibold text-wine">
                <dt>Total</dt>
                <dd>{price}</dd>
              </div>
            </dl>

            <Button
              type="submit"
              variant="brand"
              size="xl"
              className="mt-6 w-full"
              disabled={step === "processing"}
            >
              {step === "processing" ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden /> Processing demo order…
                </>
              ) : isDemo ? (
                `Complete demo order · ${price}`
              ) : (
                `Pay ${price}`
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="mt-2 w-full text-muted-foreground"
              disabled={step === "processing"}
              onClick={() => setStep("cancelled")}
            >
              Cancel checkout
            </Button>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              By continuing you agree to the{" "}
              <button
                type="button"
                className="cursor-pointer underline underline-offset-2 hover:text-burgundy"
                onClick={() => onLegal("terms")}
              >
                Terms &amp; Conditions
              </button>{" "}
              and{" "}
              <button
                type="button"
                className="cursor-pointer underline underline-offset-2 hover:text-burgundy"
                onClick={() => onLegal("privacy")}
              >
                Privacy Policy
              </button>
              .
            </p>
          </form>
        )}

        {step === "success" && order && (
          <div className="p-6 text-center sm:p-10">
            <CheckCircle2 className="mx-auto size-12 text-rose-red" aria-hidden />
            <DialogTitle className="display mt-4 text-3xl sm:text-4xl">
              Thank You for Your Purchase!
            </DialogTitle>
            <DialogDescription className="mt-2 text-base text-foreground/80">
              Your Creator Growth Playbook order has been received.
            </DialogDescription>

            {order.demo && (
              <p className="mx-auto mt-5 max-w-md rounded-xl bg-wine px-4 py-3 text-sm text-ivory">
                <strong className="font-semibold">Demonstration order.</strong> No real payment was
                taken and no workbook has been sold.
              </p>
            )}

            <div className="mt-6 flex flex-col items-center gap-5 rounded-xl bg-blush p-5 text-left sm:flex-row">
              <img
                src={bookAsset.url}
                alt="The Creator Growth Playbook workbook cover"
                width={112}
                height={112}
                className="size-28 shrink-0 rounded-lg object-cover"
              />
              <dl className="min-w-0 space-y-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-burgundy">
                    Order reference
                  </dt>
                  <dd className="font-semibold text-wine">{order.reference}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-burgundy">Email</dt>
                  <dd className="break-all font-medium">{order.email}</dd>
                </div>
              </dl>
            </div>

            <p className="mx-auto mt-5 max-w-md text-sm text-muted-foreground">
              {order.demo
                ? "After a real purchase, secure access instructions appear here and are sent by email. In this demo, the button below opens the sample pages."
                : "Follow the secure access instructions sent to your email to open your workbook."}
            </p>
            <Button variant="brand" size="xl" className="mt-6 w-full sm:w-auto" onClick={goToSamples}>
              {order.demo ? "View the workbook preview" : "Access your workbook"}
            </Button>
          </div>
        )}

        {step === "cancelled" && (
          <div className="p-6 text-center sm:p-10">
            <XCircle className="mx-auto size-12 text-rose-red" aria-hidden />
            <DialogTitle className="display mt-4 text-3xl">Checkout cancelled</DialogTitle>
            <DialogDescription className="mt-2 text-base text-foreground/80">
              No payment was taken and no order was created.
            </DialogDescription>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button variant="brand" size="xl" onClick={() => setStep("form")}>
                Return to checkout
              </Button>
              <Button variant="brandOutline" size="xl" onClick={() => onOpenChange(false)}>
                Back to the website
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
