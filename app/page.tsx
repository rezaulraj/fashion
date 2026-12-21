import Image from "next/image";
import Link from "next/link";
import { Corner, Emblem } from "@/components/icons";
import { PhotoLink } from "@/components/PhotoLink";
import { ProductCard } from "@/components/ProductCard";
import { categories, collections, house, HOUSE, photos, photoTarget } from "@/lib/catalog";

export default function Home() {
  return (
    <main>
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
        <PhotoLink {...photoTarget(photos.traveller)} />
        <div className="hero-copy">
          <p className="eyebrow">Gifting</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">A holiday journey</h1>
          <div className="mt-4 flex justify-center gap-7">
            <Link href="/category/women" className="text-link">Gifts for Her</Link>
            <Link href="/category/men" className="text-link">Gifts for Him</Link>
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
          {categories.map(({ slug, title, tile }) => tile && (
            <li key={slug} className="reveal">
              <Link href={`/category/${slug}`} className="group block text-center">
                <span className="relative block aspect-4/5 overflow-hidden">
                  <Image
                    src={tile.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 34vw, 70vw"
                    style={{ objectPosition: tile.position }}
                    className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-106"
                  />
                </span>
                <span className="underline-grow mt-4 inline-block">{title}</span>
              </Link>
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
            <PhotoLink {...photoTarget(c.banner)} />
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
              {c.links.map((l) => <Link key={l.label} href={l.href} className="pill">{l.label}</Link>)}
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
            <li key={h.title} className="reveal group relative text-center">
              <div className="relative aspect-4/3 overflow-hidden md:aspect-4/5">
                <Image
                  src={h.photo.src}
                  alt={h.photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 92vw"
                  style={{ objectPosition: h.photo.position }}
                  className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-106"
                />
              </div>
              <h3 className="mt-6 text-xl">{h.title}</h3>
              <Link href={h.href} className="text-link stretched mt-2">{h.link}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
