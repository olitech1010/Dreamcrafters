import type { Metadata } from "next";
import { Cta, PageHero } from "../components/Blocks";
import { Reveal } from "../components/Motion";

export const metadata: Metadata = {
  title: "About Us",
  description: "Dream Crafters Designs is an architectural, structural design and construction company in Lashibi, Tema, Ghana.",
  alternates: { canonical: "/about" },
};

const values = ["Professionalism", "Creativity and Innovation", "Structural Safety", "Quality Workmanship", "Transparency", "Customer Satisfaction"];
const approach = [
  ["Architectural design", "We shape spaces around how you will live and work in them."],
  ["Structural engineering", "We size and detail the structure so the design can be built safely."],
  ["Construction documentation", "We turn both into clear drawings and quantities for approval and pricing."],
  ["Project execution", "We build or supervise from the same documents, so intent is not lost on site."],
];

export default function About() {
  return (
    <>
      <PageHero image="about" kicker="About us" title="We craft dreams that last" text="Architecture, structural design and construction from Lashibi, Tema." />
      <section className="section">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Who we are</p>
            <h2>One company, from first sketch to finished building</h2>
            <p>Dream Crafters Designs is an architectural, structural design and construction company focused on delivering innovative, functional and reliable building solutions for residential, commercial and industrial developments.</p>
          </Reveal>
          <Reveal delay={0.15}><img src="/images/svc-management.webp" alt="Two supervisors reviewing a building under construction" loading="lazy" /></Reveal>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split">
          <Reveal><div className="statement"><p className="kicker">Our mission</p><p>To transform ideas into well-designed, functional and reliable structures through professional design, engineering and construction solutions.</p></div></Reveal>
          <Reveal delay={0.15}><div className="statement"><p className="kicker">Our vision</p><p>To become a recognised architectural and construction brand known for excellence, innovation and the creation of lasting structures.</p></div></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Reveal><p className="kicker">Core values</p><h2>What we hold ourselves to</h2></Reveal>
          <ul className="grid three values">{values.map((v, i) => <li key={v}><Reveal delay={(i % 3) * 0.1}>{v}</Reveal></li>)}</ul>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <Reveal><p className="kicker">Our approach</p><h2>How the disciplines work together</h2></Reveal>
          <ol className="steps four-steps">{approach.map(([t, d], i) => <li key={t}><Reveal delay={i * 0.1}><h3>{t}</h3><p>{d}</p></Reveal></li>)}</ol>
        </div>
      </section>
      <Cta title="Ready to start?" label="Work With Us" href="/contact" />
    </>
  );
}
