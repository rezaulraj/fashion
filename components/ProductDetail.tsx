"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { describe, formatPrice, swatches, type Product } from "@/lib/catalog";
import { Drawer } from "./Drawer";
import { ChevronIcon, CloseIcon, HeartIcon } from "./icons";
import { remember } from "./RecentlyViewed";
import { useShop } from "./Shop";

type Info = "colours" | "sizes" | "delivery" | "gifting" | null;

/**
 * Photos on the left and a panel that stays in view on the right. On phones the photos become
 * a swipeable row above the panel. Any photo opens full screen.
 */
export function ProductDetail({
  product,
  colours,
  sizes,
  compare,
}: {
  product: Product;
  colours: Product[];
  sizes: Product[];
  compare?: { src: string; href: string };
}) {
  const { wishes, toggleWish, changeQuantity, open } = useShop();
  const [info, setInfo] = useState<Info>(null);
  const [shown, setShown] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [added, setAdded] = useState(false);
  const wished = wishes.includes(product.id);
  const { text, features } = describe(product);

  useEffect(() => remember(product.id), [product.id]);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(t);
  }, [added]);

  const close = () => setInfo(null);
  const options = info === "colours" ? colours : sizes;

  return (
    <div className="pdp">
      <div>
        <ul
          className="pdp-gallery"
          aria-label={`Photos of the ${product.name}`}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.scrollWidth > el.clientWidth) setShown(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {product.gallery.srcs.map((src, i) => (
            <li key={src} className="pdp-photo" data-square={product.gallery.square}>
              <button type="button" className="block size-full cursor-zoom-in" aria-label={`Enlarge photo ${i + 1}`} onClick={() => setZoom(i)}>
                <Image
                  src={src}
                  alt={i === 0 ? product.alt : `${product.alt}, another view`}
                  fill
                  preload={i === 0}
                  sizes="(min-width: 64rem) 50vw, 100vw"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
        <div className="pdp-dots" aria-hidden="true">
          {product.gallery.srcs.map((src, i) => <span key={src} data-on={i === shown} />)}
        </div>
      </div>

      <section className="pdp-panel" aria-labelledby="product-name">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.8rem] text-muted tabular-nums">{product.reference}</p>
            <p className="mt-1 text-[0.8rem] text-muted">Complimentary delivery in 2–3 working days</p>
          </div>
          <button
            type="button"
            className="icon-button -mt-2 -mr-3"
            aria-pressed={wished}
            aria-label={`Save ${product.name} to wishlist`}
            onClick={() => toggleWish(product.id)}
          >
            <HeartIcon filled={wished} />
          </button>
        </div>
        {product.tag && <p className="mt-4 text-[0.8rem] text-gilt">{product.tag}</p>}
        <h1 id="product-name" className={`${product.tag ? "mt-1" : "mt-4"} text-[1.6rem] leading-tight`}>{product.name}</h1>
        <p className="mt-2 tabular-nums">{formatPrice(product.price)}</p>

        <div className="mt-8 border-t border-line">
          <button type="button" className="pdp-row" onClick={() => setInfo("colours")} disabled={colours.length < 2}>
            <span>Colour</span>
            <span className="flex items-center gap-2 text-muted capitalize">
              {product.colour}
              <span className="swatch size-3.5!" style={{ background: swatches[product.colour] ?? "#ccc" }} />
              {colours.length > 1 && <ChevronIcon />}
            </span>
          </button>
          {sizes.length > 0 && (
            <button type="button" className="pdp-row" onClick={() => setInfo("sizes")}>
              <span>Other sizes</span>
              <span className="flex items-center gap-2 text-muted">{product.type}<ChevronIcon /></span>
            </button>
          )}
        </div>

        {compare && (
          <Link href={compare.href} className="pdp-card group">
            <Image src={compare.src} alt="" width={64} height={80} className="h-20 w-16 object-cover" />
            <span className="flex-1">
              Not sure about the size?
              <span className="mt-1 block text-[0.85rem] text-muted">Compare the different models as worn.</span>
            </span>
            <ChevronIcon className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        )}

        <button
          type="button"
          className="pill pill-solid mt-6 w-full justify-center"
          onClick={() => {
            changeQuantity(product.id, 1);
            setAdded(true);
            open("bag");
          }}
        >
          {added ? "Added to your bag" : "Add to Shopping Bag"}
        </button>
        <p role="status" className="sr-only">{added ? `${product.name} added to your bag` : ""}</p>
        <a href="#contact" className="text-link mx-auto mt-3 block w-fit text-[0.9rem]">Contact an Advisor</a>

        <div className="mt-8">
          <p className="pdp-text" data-open={more}>{text}</p>
          <button type="button" className="text-link mt-1 text-[0.9rem]" aria-expanded={more} onClick={() => setMore(!more)}>
            {more ? "See less" : "See more"}
          </button>
        </div>

        <div className="mt-6">
          <details className="accordion">
            <summary>Detailed features</summary>
            <ul className="list-disc pl-5 text-muted">
              {features.map((f) => <li key={f} className="py-0.5">{f}</li>)}
            </ul>
          </details>
          <details className="accordion">
            <summary>Sustainability</summary>
            <p className="text-muted">Leather comes from tanneries certified for their environmental practices, and every piece can be repaired in our workshops to extend its life.</p>
          </details>
          <details className="accordion">
            <summary>Product care</summary>
            <p className="text-muted">Keep away from water, oils and direct sunlight. Store in the dust bag provided, filled with paper so it keeps its shape.</p>
          </details>
          <details className="accordion">
            <summary>Find in store</summary>
            <p className="text-muted">Available at the London New Bond Street and Paris Place Vendôme stores. Contact an advisor to reserve it.</p>
          </details>
        </div>

        <div className="mt-8">
          <button type="button" className="pdp-row border-0" onClick={() => setInfo("delivery")}>
            <span>Complimentary delivery & returns</span><ChevronIcon />
          </button>
          <button type="button" className="pdp-row border-0" onClick={() => setInfo("gifting")}>
            <span>Gifting</span><ChevronIcon />
          </button>
        </div>
      </section>

      <Drawer open={info === "colours" || info === "sizes"} onClose={close} title={info === "sizes" ? "Other sizes" : "Colours"}>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 overflow-y-auto pb-4">
          {options.map((o) => (
            <li key={o.id}>
              <Link href={`/product/${o.id}`} onClick={close} aria-current={o.id === product.id ? "page" : undefined} className="option-card group">
                <span className="relative block aspect-4/5 overflow-hidden bg-[#ebeae8]">
                  <Image src={o.images[0]} alt="" fill sizes="14rem" className="object-cover transition-transform duration-700 ease-silk group-hover:scale-105" />
                </span>
                <span className="mt-2 block text-[0.9rem]">{info === "sizes" ? o.name : <span className="capitalize">{o.colour}</span>}</span>
                <span className="block text-[0.85rem] text-muted">{formatPrice(o.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Drawer>
      <Drawer open={info === "delivery"} onClose={close} title="Delivery & returns">
        <div className="space-y-4 text-muted">
          <p>Standard delivery is complimentary and arrives in 2–3 working days. Express delivery the next working day is £15.</p>
          <p>You can return any unused piece within 30 days, free of charge, by courier or in any of our stores.</p>
        </div>
      </Drawer>
      <Drawer open={info === "gifting"} onClose={close} title="Gifting">
        <div className="space-y-4 text-muted">
          <p>Every order arrives in our signature box, tied with a ribbon and finished with a hand-written card on request.</p>
          <p>Add a gift receipt at checkout so prices stay a surprise.</p>
        </div>
      </Drawer>

      {zoom !== null && <Zoom product={product} start={zoom} onClose={() => setZoom(null)} />}
    </div>
  );
}

/** Full-screen photos, swiped or stepped with the arrow keys. */
function Zoom({ product, start, onClose }: { product: Product; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);

  useEffect(() => {
    ref.current?.showModal();
    const el = strip.current!;
    el.scrollTo({ left: start * el.clientWidth, behavior: "instant" });
  }, [start]);

  const step = (by: number) => strip.current?.scrollBy({ left: by * strip.current.clientWidth, behavior: "smooth" });

  return (
    <dialog
      ref={ref}
      className="zoom"
      aria-label={`${product.name} photos`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <ul ref={strip} className="zoom-strip">
        {product.gallery.srcs.map((src, i) => (
          <li key={src} className="relative">
            <Image src={src} alt={i === 0 ? product.alt : ""} fill sizes="100vw" quality={90} className="object-contain" />
          </li>
        ))}
      </ul>
      <button type="button" className="icon-button absolute top-3 right-3" aria-label="Close photos" onClick={() => ref.current?.close()}>
        <CloseIcon />
      </button>
      <button type="button" className="zoom-arrow left-2" aria-label="Previous photo" onClick={() => step(-1)}>
        <ChevronIcon className="rotate-180" />
      </button>
      <button type="button" className="zoom-arrow right-2" aria-label="Next photo" onClick={() => step(1)}>
        <ChevronIcon />
      </button>
    </dialog>
  );
}
