import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import { Reveal } from "./components/Motion";
import { plans, services, showcase, testimonials, whatsappLink } from "@/lib/site";

const trust = [
  ["Design to delivery", "One team for drawings, engineering and building"],
  ["Structural safety", "Engineering built into every design"],
  ["Made for Ghana", "Designs suited to local plots, climate and materials"],
  ["Talk to us easily", "Call or WhatsApp from anywhere"],
];
const reasons = ["Innovative, functional designs", "Attention to detail", "Technical excellence", "Quality and safety", "Client-focused approach", "Professional project delivery"];
const steps = [
  ["Consultation", "We learn your requirements."],
  ["Design", "We develop suitable design solutions."],
  ["Planning", "We prepare drawings and documentation."],
  ["Execution", "We coordinate and carry out the approved project."],
  ["Delivery", "We complete and hand over your project."],
];
const img = (name: string) => `/images/${name}.webp`;

function Head({ kicker, title, href, link }: { kicker: string; title: string; href?: string; link?: string }) {
  return (
    <Reveal className="head">
      <div><p className="kicker">{kicker}</p><h2>{title}</h2></div>
      {href && <Link className="more" href={href}>{link} →</Link>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="trust">
        <ul className="wrap">{trust.map(([t, d], i) => <li key={t}><Reveal delay={i * 0.1}><strong>{t}</strong><span>{d}</span></Reveal></li>)}</ul>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal><img src={img("about")} alt="Architect drawing a house floor plan" loading="lazy" /></Reveal>
          <Reveal delay={0.15}>
            <p className="kicker">Who we are</p>
            <h2>Architecture, structure and construction under one roof</h2>
            <p>Dream Crafters Designs is an architectural, structural design and construction company delivering innovative, functional and reliable building solutions for residential, commercial and industrial developments.</p>
            <Link className="btn" href="/about">Read More</Link>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Head kicker="What we do" title="Our services" href="/services" link="All services" />
          <div className="grid four">
            {services.map(([name, image, text], i) => (
              <Reveal key={name} delay={(i % 4) * 0.1}>
              <article className="card">
                <img src={img(image)} alt="" loading="lazy" />
                <div>
                  <h3>{name}</h3><p>{text}</p>
                  <Link className="more" href={`/services#${image}`}>Learn more<span className="sr-only"> about {name}</span> →</Link>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head kicker="Drawing store" title="Explore our drawing collection" href="/drawing-store" link="View all drawings" />
          <p className="note">Sample listings that show the layout. Real designs and GH₵ prices will replace them.</p>
          <div className="grid four">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
              <article className="card">
                <img src={img(p.image)} alt={`${p.name} preview`} loading="lazy" />
                <div>
                  <p className="tag">{p.type}</p><h3>{p.name}</h3>
                  <ul className="specs"><li><b>{p.beds}</b> Beds</li><li><b>{p.floors}</b> {p.floors > 1 ? "Floors" : "Floor"}</li></ul>
                  <p>{p.pack}</p>
                  <p className="price">Price coming soon</p>
                  <a className="btn btn-dark" href={whatsappLink(`Hello, I would like details on the "${p.name}" drawing package.`)}>View Details</a>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <Head kicker="Our work" title="Projects we take on" href="/projects" link="View all projects" />
          <div className="grid four">
            {showcase.map(([name, image], i) => (
              <Reveal key={name} delay={i * 0.1}>
              <figure className="tile">
                <img src={img(image)} alt={`${name} building example`} loading="lazy" />
                <figcaption>{name}</figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
          <p className="note">Illustrative images. Our own project photographs will appear here.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">Why choose us</p>
            <h2>Built on care and technical skill</h2>
            <ul className="checks">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.15}>
          <video autoPlay muted loop playsInline preload="metadata" poster={img("site-poster")} aria-label="Excavator working on a building site">
            <source src="/video/site.mp4" type="video/mp4" />
          </video>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Head kicker="How we work" title="From first talk to handover" />
          <ol className="steps">{steps.map(([t, d], i) => <li key={t}><Reveal delay={i * 0.12}><h3>{t}</h3><p>{d}</p></Reveal></li>)}</ol>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="wrap grid three">
            {testimonials.map((t) => <blockquote key={t.name}><p>{t.quote}</p><footer>{t.name}, {t.project}</footer></blockquote>)}
          </div>
        </section>
      )}

      <section className="cta" style={{ backgroundImage: `url(${img("cta")})` }}>
        <Reveal className="wrap">
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s turn your ideas into reality.</p>
          <div className="buttons">
            <Link className="btn" href="/contact">Request a Quote</Link>
            <a className="btn btn-ghost" href={whatsappLink("Hello, I have a project in mind.")}>Contact Us</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
