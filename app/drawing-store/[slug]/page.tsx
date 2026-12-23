import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Buy from "./Buy";
import PlanCard from "../../components/PlanCard";
import { Reveal } from "../../components/Motion";
import { findPlan, plans } from "@/lib/plans";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => plans.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findPlan((await params).slug);
  if (!p) return {};
  const description = `${p.ref} · ${p.type}${p.beds ? ` · ${p.beds} bedrooms` : ""} · ${p.floors} ${p.floors > 1 ? "floors" : "floor"}. ${p.description}`;
  return {
    title: p.name,
    description,
    alternates: { canonical: `/drawing-store/${p.slug}` },
    // What WhatsApp and social apps show when the link is shared.
    openGraph: { type: "website", title: `${p.name} (${p.ref})`, description, url: `/drawing-store/${p.slug}`, images: [{ url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: p.name }] },
    robots: { index: false }, // sample listing: remove when the designs are real
  };
}

export default async function PlanPage({ params }: Props) {
  const p = findPlan((await params).slug);
  if (!p) notFound();
  const related = plans.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  const facts = [["Reference", p.ref], ["Category", p.category], ["Building type", p.type], ["Bedrooms", p.beds ?? "Not applicable"], ["Floors", p.floors], ["Floor area", p.area ?? "To be confirmed"]];
  return (
    <>
      <section className="section product">
        <div className="wrap">
          <p className="crumbs"><Link href="/drawing-store">Drawing Store</Link> / {p.name}</p>
          <div className="detail">
            <div className="shots">
              {p.images.map((image, i) => <img key={image} src={`/images/${image}.webp`} alt={`${p.name} preview ${i + 1}`} loading={i ? "lazy" : "eager"} />)}
              <p className="note">Sample listing with stock images. Real renders and drawing previews will appear here.</p>
            </div>
            <aside>
              <h1 className="page-title">{p.name}</h1>
              <p>{p.description}</p>
              <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <Buy plan={p} />
            </aside>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <Reveal><h2>Similar designs</h2></Reveal>
          <div className="grid four related">{related.map((r) => <PlanCard key={r.slug} plan={r} />)}</div>
        </div>
      </section>
    </>
  );
}
