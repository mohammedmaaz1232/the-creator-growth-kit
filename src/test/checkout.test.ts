import { describe, expect, it } from "vitest";

import { PAYMENT_PROVIDER, checkoutSchema, createDemoOrder, formatPrice } from "@/lib/product";

describe("workbook checkout rules", () => {
  it("shows the workbook price as €20", () => {
    expect(formatPrice()).toBe("€20");
  });

  it("stays in demo mode until a payment provider is connected", () => {
    expect(PAYMENT_PROVIDER).toBe("demo");
  });

  it("never marks a demo order as paid", () => {
    const order = createDemoOrder({ name: "Ada Lovelace", email: "ada@example.com" }, "ABC123");
    expect(order.demo).toBe(true);
    expect(order.paid).toBe(false);
    expect(order.reference).toBe("DEMO-ABC123");
  });

  it("requires a name and a valid email", () => {
    expect(checkoutSchema.safeParse({ name: "", email: "ada@example.com" }).success).toBe(false);
    expect(checkoutSchema.safeParse({ name: "Ada", email: "not-an-email" }).success).toBe(false);
    expect(checkoutSchema.safeParse({ name: "Ada", email: "ada@example.com" }).success).toBe(true);
  });
});
