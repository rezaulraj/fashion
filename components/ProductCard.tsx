"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatPrice, type Product } from "@/lib/catalog";
import { ChevronIcon, HeartIcon } from "./icons";
import { useShop } from "./Shop";

/**
 * Hovering fades from the studio shot to the styled shot; the arrows step through every photo.
 * Touch screens swipe instead.
 */
export function ProductCard({ product, overlay = false }: { product: Product; overlay?: boolean }) {
  const { wishes, toggleWish, changeQuantity, open } = useShop();
  const [shown, setShown] = useState(0);
  const touchStart = useRef(0);
  const wished = wishes.includes(product.id);
  const label = `${product.name}, ${product.colour}`;
  const step = (by: number) => setShown((i) => (i + by + product.images.length) % product.images.length);

  const details = (
    <div className="product-info" data-hidden={overlay && shown > 0}>
      {overlay && product.tag && <p className="text-muted">{product.tag}</p>}
      <h3><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
      <p className="text-muted tabular-nums">{formatPrice(product.price)}</p>
    </div>
  );

  return (
    <article className="product reveal" data-overlay={overlay}>
      <div
        className="product-stage"
        onPointerEnter={(e) => e.pointerType === "mouse" && setShown(1)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setShown(0)}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
        }}
      >
        {product.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? product.alt : ""}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="product-image"
            data-shown={i === shown}
          />
        ))}
        <Link href={`/product/${product.id}`} className="product-link" tabIndex={-1} aria-hidden="true" />
        {overlay && details}
        <button
          type="button"
          className="icon-button absolute top-1 right-1 z-2"
          aria-pressed={wished}
          aria-label={`Save ${label} to wishlist`}
          onClick={() => toggleWish(product.id)}
        >
          <HeartIcon filled={wished} />
        </button>
        <button type="button" className="product-arrow left-0" aria-label={`Previous photo of ${label}`} onClick={() => step(-1)}>
          <ChevronIcon className="rotate-180" />
        </button>
        <button type="button" className="product-arrow right-0" aria-label={`Next photo of ${label}`} onClick={() => step(1)}>
          <ChevronIcon />
        </button>
        <button
          type="button"
          className="quick-add"
          aria-label={`Add ${label} to bag`}
          onClick={() => {
            changeQuantity(product.id, 1);
            open("bag");
          }}
        >
          Add to bag
        </button>
      </div>
      {!overlay && details}
    </article>
  );
}
