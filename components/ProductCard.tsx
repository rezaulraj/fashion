"use client";

import Image from "next/image";
import { formatPrice, type Product } from "@/lib/catalog";
import { HeartIcon } from "./icons";
import { useShop } from "./Shop";

export function ProductCard({ product }: { product: Product }) {
  const { wishes, toggleWish, changeQuantity, open } = useShop();
  const wished = wishes.includes(product.id);

  return (
    <article className="product reveal">
      <div className="relative aspect-4/5 overflow-hidden bg-[#ebeae8]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 1024px) 23vw, 46vw"
          className="product-image object-cover"
        />
        <button
          type="button"
          className="icon-button absolute top-1 right-1"
          aria-pressed={wished}
          aria-label={`Save ${product.name} to wishlist`}
          onClick={() => toggleWish(product.id)}
        >
          <HeartIcon filled={wished} />
        </button>
        <button
          type="button"
          className="quick-add"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => {
            changeQuantity(product.id, 1);
            open("bag");
          }}
        >
          Add to bag
        </button>
      </div>
      <h3 className="mt-3 text-[0.95rem]">{product.name}</h3>
      <p className="text-[0.95rem] text-muted tabular-nums">{formatPrice(product.price)}</p>
    </article>
  );
}
