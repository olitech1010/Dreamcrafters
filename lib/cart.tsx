"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { findPlan, type PackageId } from "./plans";

// Digital drawings: one of each design and package, so no quantities.
export type Item = { slug: string; pack: PackageId };
const KEY = "dc-cart";

type Cart = { items: Item[]; ready: boolean; add: (i: Item) => void; remove: (i: Item) => void; clear: () => void };
const Context = createContext<Cart | null>(null);
const same = (a: Item, b: Item) => a.slug === b.slug && a.pack === b.pack;
const valid = (i: Item) => !!findPlan(i.slug)?.packages.includes(i.pack);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const load = () => {
      try { setItems((JSON.parse(localStorage.getItem(KEY) ?? "[]") as Item[]).filter(valid)); } catch { setItems([]); }
    };
    load();
    setReady(true);
    window.addEventListener("storage", load); // keep open tabs in step
    return () => window.removeEventListener("storage", load);
  }, []);
  const update = (next: (current: Item[]) => Item[]) =>
    setItems((current) => {
      const value = next(current);
      try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* storage blocked: cart lasts for this visit */ }
      return value;
    });
  return (
    <Context.Provider value={{
      items, ready,
      add: (i) => update((c) => (c.some((x) => same(x, i)) ? c : [...c, i])),
      remove: (i) => update((c) => c.filter((x) => !same(x, i))),
      clear: () => update(() => []),
    }}>{children}</Context.Provider>
  );
}

export function useCart() {
  const cart = useContext(Context);
  if (!cart) throw new Error("useCart needs CartProvider");
  return cart;
}
