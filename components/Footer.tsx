import Link from "next/link";
import { BRAND, HOUSE, navigation } from "@/lib/catalog";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="eyebrow">Help</h2>
          <p className="mt-4 max-w-[22em] text-muted">
            Our client advisors will be delighted to assist you by phone, by email or in store.
          </p>
        </div>
        <div>
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-2">
            {navigation.map((n) => (
              <li key={n.href}><Link href={n.href} className="footer-link"><span className="underline-grow">{n.label}</span></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Services</h2>
          <ul className="mt-2 text-muted">
            {["Repairs", "Personalisation", "Art of Gifting", "Product Care"].map((s) => <li key={s} className="footer-link">{s}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">About {HOUSE}</h2>
          <p className="mt-4 max-w-[22em] text-muted">
            Leather goods, perfume and travel pieces, designed to be carried for a lifetime.
          </p>
        </div>
      </div>
      <div className="overflow-hidden pb-24 text-center">
        <a href="#top" className="footer-mark" aria-label="Back to top">{BRAND}</a>
      </div>
    </footer>
  );
}
