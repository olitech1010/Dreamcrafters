"use client";
import { useState } from "react";
import CartItems, { EmptyCart, useSummary } from "../components/CartItems";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/plans";
import { orderMessage } from "@/lib/order";
import { whatsappLink } from "@/lib/site";

// Orders finish on WhatsApp for now. Paystack will be added here later.
export default function Checkout() {
  const { items, ready, clear } = useCart();
  const { rows, total } = useSummary();
  const [sent, setSent] = useState<string>();

  if (!ready) return <p>Loading your order…</p>;
  if (!items.length) return <EmptyCart />;

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (key: string) => String(f.get(key) ?? "").trim();
    const orderRef = `DC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const lines = rows.map(({ plan, pack, price }) => ({ name: plan.name, ref: plan.ref, pack, price: money(price), url: `${window.location.origin}/drawing-store/${plan.slug}` }));
    const link = whatsappLink(orderMessage(orderRef, { name: text("name"), phone: text("phone"), email: text("email"), location: text("location"), notes: text("notes") }, lines, total));
    setSent(link);
    window.location.href = link;
  }

  return (
    <div className="contact">
      <div><h2>Order summary</h2><CartItems /></div>
      <form className="form" onSubmit={send}>
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
        <label>Town or city (optional)<input name="location" autoComplete="address-level2" /></label>
        <label className="full">Notes (optional)<textarea name="notes" rows={3} /></label>
        <div className="full">
          <button className="btn" type="submit">Send Order on WhatsApp</button>
          <p className="note">No payment is taken here. We confirm the price, files and payment with you on WhatsApp.</p>
          {sent && (
            <p role="status">Press send in WhatsApp to place your order. <a className="more" href={sent}>Open WhatsApp again</a> · <button type="button" className="link" onClick={clear}>I have sent it, empty my cart</button></p>
          )}
        </div>
      </form>
    </div>
  );
}
