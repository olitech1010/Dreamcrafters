import type { Metadata } from "next";
import Gallery from "./Gallery";
import { Cta, PageHero } from "../components/Blocks";

export const metadata: Metadata = {
  title: "Projects",
  description: "Architectural, structural, roofing and construction projects by category: residential, commercial and industrial.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <>
      <PageHero image="svc-3d" kicker="Portfolio" title="Our projects and designs" text="Selected architectural, structural and construction work." />
      <section className="section"><div className="wrap"><Gallery /></div></section>
      <Cta title="Have a similar project in mind?" label="Request a Quote" href="/contact" />
    </>
  );
}
