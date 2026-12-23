"use client";
import { useState } from "react";
import PlanCard from "../components/PlanCard";
import { categories, plans, type Plan } from "@/lib/plans";
import { whatsappLink } from "@/lib/site";

const unique = <T,>(list: T[]) => [...new Set(list)];
const lowest = (p: Plan) => Math.min(...p.packages.map((id) => p.price?.[id] ?? Infinity));
const hasPrices = plans.some((p) => lowest(p) !== Infinity);
const empty = { q: "", category: "", type: "", beds: "", floors: "", max: "", sort: "featured" };

export default function Store() {
  const [f, setF] = useState(empty);
  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [key]: e.target.value, ...(key === "category" ? { type: "" } : {}) });
  const q = f.q.trim().toLowerCase();
  const shown = plans
    .filter((p) =>
      (!q || `${p.name} ${p.ref} ${p.type} ${p.category} ${p.description}`.toLowerCase().includes(q)) &&
      (!f.category || p.category === f.category) && (!f.type || p.type === f.type) &&
      (!f.beds || (p.beds ?? 0) === +f.beds || (f.beds === "5" && (p.beds ?? 0) >= 5)) &&
      (!f.floors || p.floors === +f.floors || (f.floors === "3" && p.floors >= 3)) &&
      (!f.max || lowest(p) <= +f.max))
    .sort((a, b) => (f.sort === "latest" ? 0 : Number(!!b.featured) - Number(!!a.featured)) || b.added.localeCompare(a.added));
  const types = unique(plans.filter((p) => !f.category || p.category === f.category).map((p) => p.type)).sort();
  return (
    <>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="search">Search<input type="search" value={f.q} onChange={set("q")} placeholder="Name, reference or type" /></label>
        <label>Category<select value={f.category} onChange={set("category")}><option value="">All</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Building type<select value={f.type} onChange={set("type")}><option value="">All</option>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Bedrooms<select value={f.beds} onChange={set("beds")}><option value="">Any</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5+</option></select></label>
        <label>Floors<select value={f.floors} onChange={set("floors")}><option value="">Any</option><option value="1">1</option><option value="2">2</option><option value="3">3+</option></select></label>
        {hasPrices && <label>Maximum price (GH₵)<input inputMode="numeric" value={f.max} onChange={set("max")} /></label>}
        <label>Sort by<select value={f.sort} onChange={set("sort")}><option value="featured">Featured</option><option value="latest">Latest</option></select></label>
      </form>
      <p className="note" aria-live="polite">{shown.length} {shown.length === 1 ? "design" : "designs"} · Sample listings with stock images, showing how the store works.</p>
      {shown.length ? (
        <div className="grid four">{shown.map((p) => <PlanCard key={p.slug} plan={p} />)}</div>
      ) : (
        <p className="empty">No design matches these filters. <button type="button" onClick={() => setF(empty)}>Clear filters</button></p>
      )}
      <div className="prompt">
        <h2>Can&apos;t find the design you are looking for?</h2>
        <a className="btn" href={whatsappLink("Hello, I would like to request a custom design.")}>Request a Custom Design</a>
      </div>
    </>
  );
}
