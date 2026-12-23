import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "./EnquiryForm";
import { PageHero } from "../components/Blocks";
import { Reveal } from "../components/Motion";

export const metadata: Metadata = {
  title: "Construction",
  description: "Residential, commercial and industrial building construction, roofing, renovation and supervision in Greater Accra, Ghana.",
  alternates: { canonical: "/construction" },
};

const work = [
  ["Residential, commercial and industrial building", "svc-architecture"], ["Foundation works", "svc-construction"],
  ["Structural works", "svc-structural"], ["Roofing and truss installation", "svc-roofing"],
  ["Renovations and remodelling", "plan-2"], ["Building finishing", "work-residential"],
  ["Project management", "svc-management"],
];
const process = [
  ["Initial consultation", "We discuss what you want to build."], ["Site assessment", "We look at the plot and its conditions."],
  ["Design and planning", "Drawings and a programme of work."], ["Cost estimation and quotation", "Quantities, costs and a clear quote."],
  ["Construction execution", "We build to the approved documents."], ["Supervision and quality control", "Checks on materials and workmanship."],
  ["Completion and handover", "We hand over the finished project."],
];

export default function Construction() {
  return (
    <>
      <PageHero image="cta" kicker="Construction" title="From design to construction, we bring your vision to life" text="Construction for residential, commercial and industrial developments." />
      <section className="section">
        <div className="wrap">
          <Reveal><p className="kicker">What we build</p><h2>Construction services</h2></Reveal>
          <div className="mosaic">
            {work.map(([name, image], i) => (
              <Reveal key={name} delay={(i % 3) * 0.1}>
                <figure className="tile"><img src={`/images/${image}.webp`} alt="" loading="lazy" /><figcaption>{name}</figcaption></figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <Reveal><p className="kicker">Construction process</p><h2>Seven clear stages</h2></Reveal>
          <ol className="steps four-steps">{process.map(([t, d], i) => <li key={t}><Reveal delay={(i % 4) * 0.1}><h3>{t}</h3><p>{d}</p></Reveal></li>)}</ol>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Project gallery</p>
            <h2>Completed, ongoing and proposed</h2>
            <p>Construction progress photographs from our sites will be shown here and in the portfolio.</p>
            <div className="buttons"><Link className="btn" href="/projects">View Projects</Link></div>
            <p className="note">Illustrative stock footage.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <video autoPlay muted loop playsInline preload="metadata" poster="/images/site-poster.webp" aria-label="Excavator working on a building site">
              <source src="/video/site.mp4" type="video/mp4" />
            </video>
          </Reveal>
        </div>
      </section>
      <section className="section" id="enquiry">
        <div className="wrap narrow">
          <Reveal><p className="kicker">Enquiry</p><h2>Request a construction quotation</h2></Reveal>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
