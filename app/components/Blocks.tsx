import Link from "next/link";
import { Reveal } from "./Motion";

export function PageHero({ image, kicker, title, text }: { image: string; kicker: string; title: string; text: string }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `url(/images/${image}.webp)` }}>
      <div className="wrap"><p className="kicker">{kicker}</p><h1>{title}</h1><p>{text}</p></div>
    </section>
  );
}

export function Cta({ title, label, href }: { title: string; label: string; href: string }) {
  return (
    <section className="cta" style={{ backgroundImage: "url(/images/cta.webp)" }}>
      <Reveal className="wrap">
        <h2>{title}</h2>
        <div className="buttons"><Link className="btn" href={href}>{label}</Link></div>
      </Reveal>
    </section>
  );
}
