import Link from "next/link";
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
    <div className="head">
      <div><p className="kicker">{kicker}</p><h2>{title}</h2></div>
      {href && <Link className="more" href={href}>{link} →</Link>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${img("hero")})` }}>
        <div className="wrap">
          <p className="kicker">Architecture · Engineering · Construction</p>
          <h1>We Design.<br />We Engineer.<br /><em>We Build.</em></h1>
          <p>Turning your ideas into functional designs, safe structures and lasting buildings, for residential, commercial and industrial projects.</p>
          <div className="buttons">
            <Link className="btn" href="/drawing-store">Explore Drawings</Link>
            <Link className="btn btn-ghost" href="/contact">Start Your Project</Link>
          </div>
        </div>
      </section>

      <section className="trust">
        <ul className="wrap">{trust.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
      </section>

      <section className="section">
        <div className="wrap split">
          <img src={img("about")} alt="Architect drawing a house floor plan" loading="lazy" />
          <div>
            <p className="kicker">Who we are</p>
            <h2>Architecture, structure and construction under one roof</h2>
            <p>Dream Crafters Designs is an architectural, structural design and construction company delivering innovative, functional and reliable building solutions for residential, commercial and industrial developments.</p>
            <Link className="btn" href="/about">Read More</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Head kicker="What we do" title="Our services" href="/services" link="All services" />
          <div className="grid four">
            {services.map(([name, image, text]) => (
              <article className="card" key={name}>
                <img src={img(image)} alt="" loading="lazy" />
                <div>
                  <h3>{name}</h3><p>{text}</p>
                  <Link className="more" href="/services">Learn more<span className="sr-only"> about {name}</span> →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Head kicker="Drawing store" title="Explore our drawing collection" href="/drawing-store" link="View all drawings" />
          <p className="note">Sample listings that show the layout. Real designs and GH₵ prices will replace them.</p>
          <div className="grid four">
            {plans.map((p) => (
              <article className="card" key={p.name}>
                <img src={img(p.image)} alt={`${p.name} preview`} loading="lazy" />
                <div>
                  <p className="tag">{p.type}</p><h3>{p.name}</h3>
                  <ul className="specs"><li><b>{p.beds}</b> Beds</li><li><b>{p.floors}</b> {p.floors > 1 ? "Floors" : "Floor"}</li></ul>
                  <p>{p.pack}</p>
                  <p className="price">Price coming soon</p>
                  <a className="btn btn-dark" href={whatsappLink(`Hello, I would like details on the "${p.name}" drawing package.`)}>View Details</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <Head kicker="Our work" title="Projects we take on" href="/projects" link="View all projects" />
          <div className="grid four">
            {showcase.map(([name, image]) => (
              <figure className="tile" key={name}>
                <img src={img(image)} alt={`${name} building example`} loading="lazy" />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
          <p className="note">Illustrative images. Our own project photographs will appear here.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">Why choose us</p>
            <h2>Built on care and technical skill</h2>
            <ul className="checks">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <video autoPlay muted loop playsInline preload="metadata" poster={img("site-poster")} aria-label="Excavator working on a building site">
            <source src="/video/site.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Head kicker="How we work" title="From first talk to handover" />
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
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
        <div className="wrap">
          <h2>Have a project in mind?</h2>
          <p>Let&apos;s turn your ideas into reality.</p>
          <div className="buttons">
            <Link className="btn" href="/contact">Request a Quote</Link>
            <a className="btn btn-ghost" href={whatsappLink("Hello, I have a project in mind.")}>Contact Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
