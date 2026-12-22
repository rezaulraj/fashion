import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";
import { HOUSE } from "@/lib/catalog";

export const metadata: Metadata = { title: `Checkout | ${HOUSE}`, robots: { index: false } };

export default function CheckoutPage() {
  return (
    <main className="pt-18">
      <Checkout />
    </main>
  );
}
