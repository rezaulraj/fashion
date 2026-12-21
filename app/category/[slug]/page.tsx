import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CategoryView";
import { categories, getCategory, HOUSE, productsIn } from "@/lib/catalog";

export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  return category ? { title: `${category.title} | ${HOUSE}`, description: category.text } : {};
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const { parent, title } = category;

  return (
    <main className="category-page">
      <div className="px-4 pt-10 lg:px-9">
        {parent && <Link href={`/category/${parent.slug}`} className="text-link text-[0.95rem] text-muted">{parent.label}</Link>}
        <h1 className="mt-1 text-3xl sm:text-4xl">{title}</h1>
      </div>

      <CategoryView category={category} products={productsIn(category)} />

      <section className="mt-20 border-y border-line px-4 py-12 lg:px-9">
        <h2 className="text-xl">{category.heading}</h2>
        <p className="mt-3 max-w-[36em] text-muted">{category.text}</p>
      </section>
      <nav aria-label="Breadcrumb" className="px-4 py-5 lg:px-9">
        <ol className="flex flex-wrap gap-x-2">
          <li><Link href="/" className="text-link">{HOUSE}</Link></li>
          {parent && <li>- <Link href={`/category/${parent.slug}`} className="text-link">{parent.label}</Link></li>}
          <li className="py-[0.35rem]" aria-current="page">- {title}</li>
        </ol>
      </nav>
    </main>
  );
}
