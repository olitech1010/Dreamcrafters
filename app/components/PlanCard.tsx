import Link from "next/link";
import { fromPrice, type Plan } from "@/lib/plans";

export default function PlanCard({ plan: p }: { plan: Plan }) {
  return (
    <article className="card">
      <img src={`/images/${p.images[0]}.webp`} alt={`${p.name} preview`} loading="lazy" />
      <div>
        <p className="tag">{p.type}</p><h3>{p.name}</h3>
        <ul className="specs">{p.beds && <li><b>{p.beds}</b> Beds</li>}<li><b>{p.floors}</b> {p.floors > 1 ? "Floors" : "Floor"}</li><li>{p.ref}</li></ul>
        <p className="price">{fromPrice(p)}</p>
        <Link className="btn btn-dark" href={`/drawing-store/${p.slug}`}>View Details<span className="sr-only"> of {p.name}</span></Link>
      </div>
    </article>
  );
}
