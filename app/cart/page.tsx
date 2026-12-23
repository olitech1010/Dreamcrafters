import type { Metadata } from "next";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Your Cart", description: "Drawing packages you have selected.", robots: { index: false } };

export default function CartPage() {
  return <section className="section"><div className="wrap narrow"><h1 className="page-title">Your cart</h1><CartView /></div></section>;
}
