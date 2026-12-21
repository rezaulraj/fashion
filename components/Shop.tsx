"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type Panel = "menu" | "search" | "wishlist" | "account" | "bag" | null;

type Shop = {
  bag: Record<string, number>;
  wishes: string[];
  panel: Panel;
  open: (panel: Panel) => void;
  changeQuantity: (id: string, change: number) => void;
  toggleWish: (id: string) => void;
};

const ShopContext = createContext<Shop | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<Record<string, number>>({});
  const [wishes, setWishes] = useState<string[]>([]);
  const [panel, open] = useState<Panel>(null);

  const changeQuantity = useCallback((id: string, change: number) => {
    setBag((current) => {
      const next = { ...current, [id]: (current[id] ?? 0) + change };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }, []);

  const toggleWish = useCallback((id: string) => {
    setWishes((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }, []);

  const value = useMemo(
    () => ({ bag, wishes, panel, open, changeQuantity, toggleWish }),
    [bag, wishes, panel, changeQuantity, toggleWish],
  );
  return <ShopContext value={value}>{children}</ShopContext>;
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop must be used inside ShopProvider");
  return shop;
}
