import Link from "next/link";
import { BRAND, HOUSE, navigation } from "@/lib/catalog";

const plain = (items: string[]) => (
  <ul className="mt-3">
    {items.map((s) => <li key={s} className="footer-link">{s}</li>)}
  </ul>
);

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line text-[0.9rem]">
      <div className="shell grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="eyebrow">Help</h2>
          <p className="mt-4 max-w-[24em]">Our client advisors will be delighted to assist you by phone, by email or in store.</p>
          {plain(["FAQ", "Product Care", "Stores"])}
        </div>
        <div>
          <h2 className="eyebrow">Services</h2>
          {plain(["Repairs", "Personalisation", "Art of Gifting"])}
        </div>
        <div>
          <h2 className="eyebrow">About {HOUSE}</h2>
          <ul className="mt-3">
            <li><Link href="/#house" className="footer-link"><span className="underline-grow">The House of {HOUSE}</span></Link></li>
            {navigation.map((n) => (
              <li key={n.href}><Link href={n.href} className="footer-link"><span className="underline-grow">{n.label}</span></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Connect</h2>
          <p className="mt-4 max-w-[24em]">News from the House, including new collections and first looks, is on its way.</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-3 pt-8">
          <p>Ship to: United Kingdom</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {["Sitemap", "Legal & privacy", "Accessibility statement", "Cookies"].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <p className="shell pt-8 text-muted">
          Personal portfolio study. Not affiliated with Louis Vuitton. Louis Vuitton names, products and photographs belong to Louis Vuitton Malletier.
        </p>
        <p className="py-10 text-center">
          <a href="#top" className="footer-mark" aria-label="Back to top">{BRAND}</a>
        </p>
      </div>
    </footer>
  );
}
