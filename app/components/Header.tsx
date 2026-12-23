"use client";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" onClick={() => setOpen(false)}>
          <img src="/brand/logo.svg" alt="Dream Crafters Designs" className="logo" />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}<span className="sr-only">Menu</span>
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"}>
          {nav.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <div className="nav-actions">
            <Link href="/drawing-store" className="btn btn-line" onClick={() => setOpen(false)}>Shop Drawings</Link>
            <Link href="/contact" className="btn" onClick={() => setOpen(false)}>Get a Quote</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
