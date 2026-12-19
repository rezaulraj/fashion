import Image from "next/image";
import { Header } from "@/components/Header";
import { Corner, Emblem } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { ShopProvider } from "@/components/Shop";
import { BRAND, categories, collections, house, HOUSE, navigation } from "@/lib/catalog";

export default function Home() {
  return (
    <ShopProvider>
      <Header />
      <main id="top">
        <section className="hero">
          <Image
            src="/images/hero.jpg"
            alt="Woman with windswept hair carrying a mustard backpack at golden hour"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="hero-image object-cover object-[35%_30%]"
          />
          <div className="hero-copy">
            <p className="eyebrow">Gifting</p>
            <h1 className="mt-2 text-4xl sm:text-5xl">A holiday journey</h1>
            <div className="mt-4 flex justify-center gap-7">
              <a href="#women" className="text-link">Gifts for Her</a>
              <a href="#men" className="text-link">Gifts for Him</a>
            </div>
          </div>
        </section>

        <section id="gifting" className="relative overflow-hidden bg-cream py-20 sm:py-28">
          <Corner className="corner top-3 left-3" />
          <Corner className="corner top-3 right-3 -scale-x-100" />
          <Corner className="corner bottom-3 left-3 -scale-y-100" />
          <Corner className="corner right-3 bottom-3 -scale-100" />
          <div className="reveal text-center">
            <Emblem className="emblem mx-auto size-11 text-gilt" />
            <h2 className="section-title mx-auto mt-6 max-w-[12em]">Explore a selection of the House’s creations</h2>
          </div>
          <ul className="shell mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {categories.map((c) => (
              <li key={c.name} className="reveal">
                <a href={c.href} className="group block text-center">
                  <span className="relative block aspect-4/5 overflow-hidden">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 34vw, 70vw"
                      style={{ objectPosition: c.position }}
                      className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-106"
                    />
                  </span>
                  <span className="underline-grow mt-4 inline-block">{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {collections.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}>
            <div className="banner">
              <Image
                src={c.banner.src}
                alt={c.banner.alt}
                fill
                sizes="100vw"
                style={{ objectPosition: c.banner.position }}
                className="banner-image object-cover"
              />
            </div>
            <div className="shell py-16 sm:py-24">
              <div className="reveal text-center">
                <p className="eyebrow">{c.eyebrow}</p>
                <h2 id={`${c.id}-title`} className="section-title mt-2">{c.title}</h2>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
                {c.products.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
              <div className="reveal mt-14 flex flex-wrap justify-center gap-4">
                {c.links.map((l) => <a key={l.label} href={l.href} className="pill">{l.label}</a>)}
              </div>
            </div>
          </section>
        ))}

        <section id="house" className="shell pt-8 pb-24 sm:pb-32">
          <div className="reveal text-center">
            <h2 className="section-title">The House of {HOUSE}</h2>
            <p className="mx-auto mt-4 max-w-[34em] text-muted">
              An enduring spirit of travel, shaped by patient hands, fine leather and a love of beautiful objects.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-4 gap-y-12 md:grid-cols-3">
            {house.map((h) => (
              <li key={h.title} className="reveal group text-center">
                <div className="relative aspect-4/3 overflow-hidden md:aspect-4/5">
                  <Image
                    src={h.image}
                    alt={h.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 92vw"
                    style={{ objectPosition: h.position }}
                    className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-106"
                  />
                </div>
                <h3 className="mt-6 text-xl">{h.title}</h3>
                <a href={h.href} className="text-link mt-2" aria-label={`${h.link}: ${h.title}`}>{h.link}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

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
                <li key={n.href}><a href={n.href} className="footer-link"><span className="underline-grow">{n.label}</span></a></li>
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
        <div className="overflow-hidden pb-10 text-center">
          <a href="#top" className="footer-mark" aria-label="Back to top">{BRAND}</a>
        </div>
      </footer>
    </ShopProvider>
  );
}
