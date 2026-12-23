"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { findPlan, money, packages } from "@/lib/plans";

export function useSummary() {
  const { items } = useCart();
  const rows = items.map((item) => {
    const plan = findPlan(item.slug)!;
    return { item, plan, pack: packages[item.pack].name, price: plan.price?.[item.pack] };
  });
  const known = rows.reduce((sum, r) => sum + (r.price ?? 0), 0);
  const unknown = rows.filter((r) => r.price === undefined).length;
  const total = !unknown ? money(known) : known ? `${money(known)} + items to be priced` : "To be confirmed on WhatsApp";
  return { rows, total };
}

export default function CartItems() {
  const { remove } = useCart();
  const { rows, total } = useSummary();
  return (
    <>
      <ul className="lines">
        {rows.map(({ item, plan, pack, price }) => (
          <li key={item.slug + item.pack}>
            <img src={`/images/${plan.images[0]}.webp`} alt="" />
            <div>
              <Link href={`/drawing-store/${plan.slug}`}>{plan.name}</Link>
              <span>{plan.ref} · {pack}</span>
              <button onClick={() => remove(item)} aria-label={`Remove ${plan.name}, ${pack}`}>Remove</button>
            </div>
            <b>{money(price)}</b>
          </li>
        ))}
      </ul>
      <p className="total"><span>Total</span><b>{total}</b></p>
    </>
  );
}

export function EmptyCart() {
  return (
    <div className="empty">
      <p>Your cart is empty.</p>
      <Link className="btn" href="/drawing-store">Browse drawings</Link>
    </div>
  );
}
