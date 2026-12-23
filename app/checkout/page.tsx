import type { Metadata } from "next";
import Checkout from "./Checkout";

export const metadata: Metadata = { title: "Checkout", description: "Send your drawing order on WhatsApp.", robots: { index: false } };

export default function CheckoutPage() {
  return <section className="section"><div className="wrap"><h1 className="page-title">Checkout</h1><Checkout /></div></section>;
}
