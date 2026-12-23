"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { motion, useReducedMotion, type Variants } from "motion/react";

const DELAY = 6500;

const slides = [
  {
    image: "hero",
    kicker: "Architecture · Engineering · Construction",
    lines: ["We Design.", "We Engineer.", "We Build."],
    text: "Turning your ideas into functional designs, safe structures and lasting buildings, for residential, commercial and industrial projects.",
    buttons: [["Explore Drawings", "/drawing-store"], ["Start Your Project", "/contact"]],
  },
  {
    image: "hero-build",
    kicker: "Construction",
    lines: ["From design", "to construction,", "we deliver."],
    text: "We bring your vision to life with construction for homes, commercial buildings and industrial developments.",
    buttons: [["Our Construction", "/construction"], ["Request a Quote", "/contact"]],
  },
  {
    image: "hero-store",
    kicker: "Drawing store",
    lines: ["Find the right", "design for your", "next project."],
    text: "Browse architectural and structural drawing packages, or ask us for a design made just for you.",
    buttons: [["Shop Drawings", "/drawing-store"], ["Custom Design", "/custom-design"]],
  },
];

const group: Variants = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } }, hide: {} };
const rise: Variants = {
  hide: { opacity: 0, y: 36, transition: { duration: 0.3 } },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroSlider() {
  const reduced = useReducedMotion();
  const [autoplay] = useState(() => Autoplay({ delay: DELAY, stopOnInteraction: false, playOnInit: false }));
  const [ref, api] = useEmblaCarousel({ loop: true, duration: 45 }, [Fade(), autoplay]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Bumped whenever the autoplay timer restarts, so the progress bar restarts with it.
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    const onTimer = () => setCycle((c) => c + 1);
    api.on("select", onSelect).on("autoplay:timerset", onTimer);
    return () => { api.off("select", onSelect).off("autoplay:timerset", onTimer); };
  }, [api]);

  // Visitors who prefer reduced motion start with the slideshow paused.
  useEffect(() => { if (reduced) setPaused(true); }, [reduced]);
  useEffect(() => {
    if (!api) return;
    if (paused) autoplay.stop(); else autoplay.play();
  }, [api, autoplay, paused]);

  const go = useCallback((i: number) => { api?.scrollTo(i); if (!paused) autoplay.reset(); }, [api, autoplay, paused]);

  return (
    <section className={paused ? "slider paused" : "slider"} aria-roledescription="carousel" aria-label="Highlights">
      <div className="slider-view" ref={ref}>
        <div className="slider-track">
          {slides.map((s, i) => {
            const active = i === index;
            const Title = i === 0 ? motion.h1 : motion.h2;
            return (
              <div className={active ? "slide active" : "slide"} key={s.image} inert={!active}
                aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
                <img src={`/images/${s.image}.webp`} alt="" draggable={false} fetchPriority={i === 0 ? "high" : "low"} />
                <motion.div className="wrap slide-copy" variants={group} initial="hide" animate={active ? "show" : "hide"}>
                  <motion.p className="kicker" variants={rise}>{s.kicker}</motion.p>
                  <Title className="slide-title">
                    {s.lines.map((line, n) => (
                      <motion.span key={line} variants={rise} className={n === s.lines.length - 1 ? "accent" : undefined}>{line}</motion.span>
                    ))}
                  </Title>
                  <motion.p className="slide-text" variants={rise}>{s.text}</motion.p>
                  <motion.div className="buttons" variants={rise}>
                    {s.buttons.map(([label, href], n) => <Link key={label} href={href} className={n ? "btn btn-ghost" : "btn"}>{label}</Link>)}
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="wrap slider-controls">
        {slides.map((s, i) => (
          <button key={s.image} className="dot" onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${s.kicker}`} aria-current={i === index}>
            <span className="dot-label">0{i + 1}<em>{s.kicker.split(" · ")[0]}</em></span>
            <span className="bar">{i === index && <i key={cycle} style={{ animationDuration: `${DELAY}ms` }} />}</span>
          </button>
        ))}
        <button className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </section>
  );
}
