import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "../../components/Blocks";
import { Reveal } from "../../components/Motion";
import { projects } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  // Sample entries are kept out of search results.
  return p ? { title: p.name, description: p.description, robots: { index: false } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const facts = [["Reference", p.ref], ["Category", p.categories.join(", ")], ["Location", p.location ?? "To be added"], ["Status", p.status ?? "Sample project"]];
  return (
    <>
      <PageHero image={p.images[0]} kicker="Sample project" title={p.name} text={p.description} />
      <section className="section">
        <div className="wrap detail">
          <div className="shots">
            {p.images.map((image) => <Reveal key={image}><img src={`/images/${image}.webp`} alt={`${p.name} illustration`} loading="lazy" /></Reveal>)}
          </div>
          <aside>
            <ul className="details">{facts.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}</ul>
            <p className="note">Stock images. Real photographs, renders and selected drawings will appear here.</p>
            <a className="btn" href={whatsappLink(`Hello, I am interested in a project like "${p.name}" (${p.ref}).`)}>Ask about a project like this</a>
            <Link className="more" href="/projects">← All projects</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
