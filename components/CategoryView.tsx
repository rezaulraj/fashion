"use client";

import Image from "next/image";
import { Fragment, useRef, useState } from "react";
import { photoTarget, swatches, typePhotos, type Category, type Photo, type Product } from "@/lib/catalog";
import { Drawer } from "./Drawer";
import { ChevronIcon, FilterIcon } from "./icons";
import { PhotoLink } from "./PhotoLink";
import { ProductCard } from "./ProductCard";

const PAGE = 32;
const ALL = "View All";
const NEW = "New In";
const sorts = {
  featured: "Featured",
  low: "Price: low to high",
  high: "Price: high to low",
} as const;

function PhotoTile({ photo, category, className }: { photo: Photo; category: Category; className: string }) {
  return (
    <li className={`photo-tile reveal ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" style={{ objectPosition: photo.position }} />
      <PhotoLink {...photoTarget(photo, category)} />
    </li>
  );
}

export function CategoryView({ category, products }: { category: Category; products: Product[] }) {
  const [tab, setTab] = useState(ALL);
  const [colours, setColours] = useState<string[]>([]);
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  const [limit, setLimit] = useState(PAGE);
  const [filtering, setFiltering] = useState(false);
  const strip = useRef<HTMLUListElement>(null);

  const types = [...new Set(products.map((p) => p.type))].map((t) => [t, products.find((p) => p.type === t)!] as const);
  const tabs = [ALL, ...(products.some((p) => p.tag === "New") ? [NEW] : []), ...(types.length > 1 ? types.map(([t]) => t) : [])];
  const palette = [...new Set(products.map((p) => p.colour))].sort();

  const matches = products.filter(
    (p) => (tab === ALL || (tab === NEW ? p.tag === "New" : p.type === tab)) && (!colours.length || colours.includes(p.colour)),
  );
  if (sort !== "featured") matches.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  const visible = matches.slice(0, limit);

  const choose = (next: string) => {
    setTab(next);
    setLimit(PAGE);
  };
  const reset = () => {
    setColours([]);
    setSort("featured");
    choose(ALL);
  };

  // The photo takes two columns and two rows, so it needs four products beside it to leave no holes.
  const hasFeature = visible.length >= 8;
  // A second photo pushes the wide banner down by two rows.
  const second = visible.length >= 20 ? category.feature2 : undefined;
  const bannerAt = second ? 20 : 12;
  const spare = visible.length % 4;

  return (
    <>
      <div className="tabs" role="group" aria-label={`Types of ${category.title.toLowerCase()}`}>
        {tabs.map((t) => (
          <button key={t} type="button" aria-pressed={t === tab} onClick={() => choose(t)}>
            {t}
          </button>
        ))}
      </div>

      {types.length > 1 && (
        <div className="relative">
          <ul ref={strip} className="strip">
            {types.map(([type, p]) => (
              <li key={type}>
                <button type="button" className="group block w-full" onClick={() => choose(type)}>
                  <span className="relative block aspect-square overflow-hidden bg-[#ebeae8]">
                    <Image
                      src={typePhotos[type] ?? p.images[0]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 17vw, 40vw"
                      className="object-cover object-top transition-transform duration-[1.4s] ease-silk group-hover:scale-106"
                    />
                  </span>
                  <span className="mt-3 block text-[0.95rem] text-muted transition-colors group-hover:text-ink">{type}</span>
                </button>
              </li>
            ))}
          </ul>
          {types.length > 6 && (
            <button
              type="button"
              className="strip-next"
              aria-label="Show more types"
              onClick={() => strip.current?.scrollBy({ left: strip.current.clientWidth / 2, behavior: "smooth" })}
            >
              <ChevronIcon />
            </button>
          )}
        </div>
      )}

      <p className="sr-only" aria-live="polite">{matches.length} products</p>

      {matches.length === 0 ? (
        <div className="shell py-24 text-center">
          <p className="text-muted">No pieces match these filters.</p>
          <button type="button" className="pill mt-6" onClick={reset}>Clear filters</button>
        </div>
      ) : (
        // Remounting on a new selection lets the grid fade in again.
        <ul key={`${tab}|${colours}|${sort}`} className="product-grid">
          {visible.map((p, i) => (
            <Fragment key={p.id}>
              {i === 4 && hasFeature && <PhotoTile photo={category.feature} category={category} className="col-span-2 row-span-2 aspect-4/5" />}
              {i === 16 && second && <PhotoTile photo={second} category={category} className="col-span-2 row-span-2 aspect-4/5" />}
              {i === bannerAt && visible.length >= 16 && (
                <li className="photo-banner col-span-full">
                  <Image src={category.banner.src} alt={category.banner.alt} fill sizes="100vw" style={{ objectPosition: category.banner.position }} className="banner-image object-cover" />
                  <div>
                    <h2 className="text-2xl">{category.heading}</h2>
                    <p className="mt-3">{category.text}</p>
                  </div>
                  <PhotoLink {...photoTarget(category.banner, category)} />
                </li>
              )}
              <li><ProductCard product={p} overlay /></li>
            </Fragment>
          ))}
          {/* Fill the end of the last row so the grid always closes cleanly. */}
          {spare > 0 && visible.length === matches.length && (
            <PhotoTile
              category={category}
              photo={hasFeature ? category.banner : category.feature}
              className={`${visible.length % 2 ? "" : "max-lg:hidden"} ${["", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][spare]}`}
            />
          )}
        </ul>
      )}

      {matches.length > limit && (
        <div className="pt-16 text-center">
          <button type="button" className="pill" onClick={() => setLimit(limit + PAGE)}>View more</button>
          <p className="mt-4 text-muted tabular-nums">{visible.length} of {matches.length}</p>
        </div>
      )}

      <div className="filter-bar">
        <button type="button" onClick={() => setFiltering(true)}>
          <FilterIcon />
          Filters &amp; Sort by
          {colours.length > 0 && <span className="tabular-nums">({colours.length})</span>}
        </button>
      </div>

      <Drawer title="Filters & Sort by" open={filtering} onClose={() => setFiltering(false)}>
        <div className="flex-1 overflow-y-auto">
          <fieldset className="mt-4">
            <legend className="text-lg">Sort by</legend>
            {Object.entries(sorts).map(([key, label]) => (
              <label key={key} className="option">
                <input type="radio" name="sort" checked={sort === key} onChange={() => setSort(key as keyof typeof sorts)} />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset className="mt-10">
            <legend className="text-lg">Colour</legend>
            <div className="grid grid-cols-2">
              {palette.map((c) => (
                <label key={c} className="option capitalize">
                  <input
                    type="checkbox"
                    checked={colours.includes(c)}
                    onChange={() => {
                      setColours(colours.includes(c) ? colours.filter((x) => x !== c) : [...colours, c]);
                      setLimit(PAGE);
                    }}
                  />
                  <span className="swatch" style={{ background: swatches[c] }} />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="flex gap-3 pt-6">
          <button type="button" className="pill flex-1 justify-center" onClick={reset}>Clear</button>
          <button type="button" className="pill pill-solid flex-1 justify-center" onClick={() => setFiltering(false)}>
            Show {matches.length}
          </button>
        </div>
      </Drawer>
    </>
  );
}
