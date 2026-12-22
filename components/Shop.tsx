"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

type Panel = "menu" | "search" | "wishlist" | "account" | "bag" | null;
type Saved = { bag: Record<string, number>; wishes: string[] };

type Shop = Saved & {
  panel: Panel;
  open: (panel: Panel) => void;
  changeQuantity: (id: string, change: number) => void;
  toggleWish: (id: string) => void;
  emptyBag: () => void;
};

const ShopContext = createContext<Shop | null>(null);

// The bag and wishlist are kept in the browser, so they survive a refresh and the trip to checkout.
const KEY = "velorne:shop";
const EMPTY: Saved = { bag: {}, wishes: [] };
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: Saved } = { raw: null, value: EMPTY };

function load(): Saved {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw !== cache.raw) {
    let value = EMPTY;
    try {
      value = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
    } catch {}
    cache = { raw, value };
  }
  return cache.value;
}

function save(change: (s: Saved) => Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(change(load())));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", l);
  };
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const { bag, wishes } = useSyncExternalStore(subscribe, load, () => EMPTY);
  const [panel, open] = useState<Panel>(null);

  const changeQuantity = useCallback((id: string, change: number) => {
    save((s) => {
      const next = { ...s.bag, [id]: (s.bag[id] ?? 0) + change };
      if (next[id] <= 0) delete next[id];
      return { ...s, bag: next };
    });
  }, []);

  const toggleWish = useCallback((id: string) => {
    save((s) => ({ ...s, wishes: s.wishes.includes(id) ? s.wishes.filter((x) => x !== id) : [...s.wishes, id] }));
  }, []);

  const emptyBag = useCallback(() => save((s) => ({ ...s, bag: {} })), []);

  const value = useMemo(
    () => ({ bag, wishes, panel, open, changeQuantity, toggleWish, emptyBag }),
    [bag, wishes, panel, changeQuantity, toggleWish, emptyBag],
  );
  return <ShopContext value={value}>{children}</ShopContext>;
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop must be used inside ShopProvider");
  return shop;
}
