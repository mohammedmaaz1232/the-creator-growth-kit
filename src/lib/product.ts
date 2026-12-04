import { z } from "zod";

/** Single place to edit the product, its price and the payment setup. */
export const PRODUCT = {
  name: "The Creator Growth Playbook",
  subtitle: "A Practical Instagram Content & Audience Growth System",
  brand: "Creator Monetisation Agency",
  format: "Digital PDF workbook",
  delivery: "Online digital access after successful payment",
  price: { amount: 20, currency: "EUR" },
} as const;

/**
 * "demo" takes no money. A real provider ("whop" | "stripe" | "razorpay") must start
 * and verify its payment on the server before any order is treated as paid.
 */
export type PaymentProvider = "demo" | "whop" | "stripe" | "razorpay";
export const PAYMENT_PROVIDER: PaymentProvider = "demo";

export function formatPrice(price: { amount: number; currency: string } = PRODUCT.price) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: price.currency,
    maximumFractionDigits: Number.isInteger(price.amount) ? 0 : 2,
  }).format(price.amount);
}

export const checkoutSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .email("Please enter a valid email address."),
});
export type CheckoutDetails = z.infer<typeof checkoutSchema>;

export type Order = CheckoutDetails & {
  reference: string;
  demo: boolean;
  paid: boolean;
};

/** A demo order is never paid; only a server-verified provider payment may set paid. */
export function createDemoOrder(details: CheckoutDetails, reference: string): Order {
  return { ...details, reference: `DEMO-${reference}`, demo: true, paid: false };
}
