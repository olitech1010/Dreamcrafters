"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { money, packages, type Plan } from "@/lib/plans";

export default function Buy({ plan }: { plan: Plan }) {
  const [pack, setPack] = useState(plan.packages[0]);
  const { items, add } = useCart();
  const router = useRouter();
  const added = items.some((i) => i.slug === plan.slug && i.pack === pack);
  const chosen = packages[pack];
  return (
    <div className="buy">
      <fieldset>
        <legend>Choose a package</legend>
        {plan.packages.map((id) => (
          <label key={id}>
            <input type="radio" name="pack" checked={pack === id} onChange={() => setPack(id)} />
            <span>{packages[id].name}</span><b>{money(plan.price?.[id])}</b>
          </label>
        ))}
      </fieldset>
      <h3>What is included</h3>
      <ul className="ticks">{chosen.includes.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="note">{chosen.excludes} File formats are confirmed before payment.</p>
      <div className="buttons">
        {added
          ? <Link className="btn btn-dark" href="/cart">In your cart · View</Link>
          : <button className="btn" onClick={() => add({ slug: plan.slug, pack })}>Add to Cart</button>}
        <button className="btn btn-line" onClick={() => { add({ slug: plan.slug, pack }); router.push("/checkout"); }}>Buy Now</button>
      </div>
    </div>
  );
}
