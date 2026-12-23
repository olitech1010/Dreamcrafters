import type { Metadata } from "next";
import Store from "./Store";
import { PageHero } from "../components/Blocks";

export const metadata: Metadata = {
  title: "Drawing Store",
  description: "Architectural and structural drawing packages for houses, commercial and industrial buildings. Order on WhatsApp.",
  alternates: { canonical: "/drawing-store" },
  openGraph: { images: ["/og/store.jpg"] },
};

export default function DrawingStore() {
  return (
    <>
      <PageHero image="hero-store" kicker="Drawing store" title="Find the right design for your next project" text="Choose a drawing package, add it to your cart and send your order on WhatsApp." />
      <section className="section"><div className="wrap"><Store /></div></section>
    </>
  );
}
