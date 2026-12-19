import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { HOUSE } from "@/lib/catalog";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${HOUSE} | Leather goods, perfume and gifts`,
  description: `Discover handbags, perfume and travel pieces from the house of ${HOUSE}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
