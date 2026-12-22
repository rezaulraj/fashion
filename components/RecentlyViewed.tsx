"use client";

import { useState, useSyncExternalStore } from "react";
import { allProducts, type Product } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const KEY = "velorne:recent";
const listeners = new Set<() => void>();

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

/** Puts a product at the front of the recently viewed list. */
export function remember(id: string) {
  const ids = [id, ...read().split(",").filter((x) => x && x !== id)].slice(0, 8);
  try {
    localStorage.setItem(KEY, ids.join(","));
  } catch {
    return;
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", l);
  };
};

/** Two tabs under the product: suggestions, and what this visitor looked at before. */
export function MoreToSee({ current, suggestions }: { current: string; suggestions: Product[] }) {
  const [tab, setTab] = useState<"like" | "recent">("like");
  const saved = useSyncExternalStore(subscribe, read, () => "");
  const recent = saved
    .split(",")
    .filter((id) => id && id !== current)
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => !!p)
    .slice(0, 4);
  const list = tab === "like" ? suggestions : recent;

  return (
    <section className="mt-24" aria-label="More to see">
      <div className="tabs" role="group" aria-label="Show">
        <button type="button" aria-pressed={tab === "like"} onClick={() => setTab("like")}>You May Also Like</button>
        <button type="button" aria-pressed={tab === "recent"} onClick={() => setTab("recent")}>Recently Viewed</button>
      </div>
      {list.length ? (
        <div key={tab} className="product-grid mt-6 lg:grid-cols-4!">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="px-4 py-16 text-muted lg:px-9">Products you look at will appear here.</p>
      )}
    </section>
  );
}
