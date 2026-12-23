import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHero } from "../components/Blocks";
import { Reveal } from "../components/Motion";
import { serviceItems, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Architectural design, structural engineering, construction drawings, truss design, 3D visualization, bills of quantities and construction in Ghana.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero image="svc-architecture" kicker="Our services" title="Design, engineering and construction" text="Take one service, or let one team carry your project from idea to handover." />
      <nav className="wrap chips" aria-label="Services on this page">
        {services.map(([name, slug]) => <a key={slug} href={`#${slug}`}>{name}</a>)}
      </nav>
      {services.map(([name, slug, text]) => (
        <section className="service" id={slug} key={slug}>
          <div className="wrap split">
            <Reveal><img src={`/images/${slug}.webp`} alt="" loading="lazy" /></Reveal>
            <Reveal delay={0.12}>
              <h2>{name}</h2>
              <p>{text}</p>
              <ul className="checks">{serviceItems[slug].map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="btn btn-dark" href="/contact">Enquire<span className="sr-only"> about {name}</span></Link>
            </Reveal>
          </div>
        </section>
      ))}
      <Cta title="Need professional assistance with your project?" label="Request a Quote" href="/contact" />
    </>
  );
}
