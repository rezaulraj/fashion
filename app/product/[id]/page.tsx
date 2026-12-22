import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { MoreToSee } from "@/components/RecentlyViewed";
import {
  allProducts,
  alsoLike,
  categoryOf,
  coloursOf,
  describe,
  getProduct,
  HOUSE,
  sizesOf,
  theSet,
  typePhotos,
} from "@/lib/catalog";

export const generateStaticParams = () => allProducts.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/product/[id]">): Promise<Metadata> {
  const product = getProduct((await params).id);
  return product ? { title: `${product.name} | ${HOUSE}`, description: describe(product).text } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[id]">) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  const category = categoryOf(product);
  const set = theSet(product);
  const look = product.look ?? (category.feature2 ?? category.feature).src;
  const compare = typePhotos[product.type] && { src: typePhotos[product.type], href: `/category/${category.slug}` };

  return (
    <main className="pt-18">
      <ProductDetail product={product} colours={coloursOf(product)} sizes={sizesOf(product)} compare={compare || undefined} />

      <section className="mt-20 lg:mt-28" aria-labelledby="the-set">
        <h2 id="the-set" className="px-4 text-xl lg:px-9">Get the set</h2>
        <div className="mt-6 grid lg:grid-cols-2">
          <div className="relative aspect-4/5 overflow-hidden bg-[#ebeae8]">
            <Image src={look} alt={product.look ? `${product.alt}, worn with a scarf` : ""} fill sizes="(min-width: 64rem) 50vw, 100vw" className="banner-image object-cover" />
          </div>
          <div className="grid grid-cols-2">
            {set.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="gift-wrap" aria-labelledby="gift-wrap">
        <div className="max-w-[28rem]">
          <h2 id="gift-wrap" className="section-title">{HOUSE} Holiday Gift Wrapping</h2>
          <p className="mt-4 text-muted">
            This holiday season every order arrives in a limited-edition wrapping, illustrated with a green train
            travelling through the snow, inspired by the excitement of journeys and the joy of reunions. While stocks last.
          </p>
          <Link href="/#gifting" className="text-link mt-5">Discover more</Link>
        </div>
        <div className="relative aspect-54/35 overflow-hidden">
          <Image src="/images/original/gift-wrapping.webp" alt="Orange gift boxes tied with navy ribbon beside two illustrated shopping bags" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-contain transition-transform duration-1000 ease-silk hover:scale-103" />
        </div>
      </section>

      <MoreToSee current={product.id} suggestions={alsoLike(product)} />

      <nav aria-label="Breadcrumb" className="mt-16 border-t border-line px-4 py-5 lg:px-9">
        <ol className="flex flex-wrap gap-x-2">
          <li><Link href="/" className="text-link">{HOUSE}</Link></li>
          {category.parent && <li>- <Link href={`/category/${category.parent.slug}`} className="text-link">{category.parent.label}</Link></li>}
          <li>- <Link href={`/category/${category.slug}`} className="text-link">{category.title}</Link></li>
          <li className="py-[0.35rem]" aria-current="page">- {product.name}</li>
        </ol>
      </nav>
    </main>
  );
}
