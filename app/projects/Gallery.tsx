"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, projects } from "@/lib/projects";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || (p.categories as string[]).includes(filter));
  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects by category">
        {["All", ...categories].map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}
      </div>
      <p className="note">Sample projects with stock photography, showing how the portfolio will work. Our own projects will replace them.</p>
      <motion.div layout className="grid three">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article layout key={p.slug} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35 }}>
              <Link href={`/projects/${p.slug}`} className="project">
                <img src={`/images/${p.images[0]}.webp`} alt="" loading="lazy" />
                <span><em>{p.categories.join(" · ")}</em><strong>{p.name}</strong><small>Sample project · {p.ref}</small></span>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
