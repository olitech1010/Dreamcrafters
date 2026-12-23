"use client";
import Link from "next/link";
import CartItems, { EmptyCart } from "../components/CartItems";
import { useCart } from "@/lib/cart";

export default function CartView() {
  const { items, ready } = useCart();
  if (!ready) return <p>Loading your cart…</p>;
  if (!items.length) return <EmptyCart />;
  return (
    <>
      <CartItems />
      <div className="buttons">
        <Link className="btn" href="/checkout">Go to Checkout</Link>
        <Link className="btn btn-line" href="/drawing-store">Keep browsing</Link>
      </div>
    </>
  );
}
