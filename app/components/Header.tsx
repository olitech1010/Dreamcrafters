"use client";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";
import { useCart } from "@/lib/cart";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" onClick={() => setOpen(false)}>
          <img src="/brand/logo.svg" alt="Dream Crafters Designs" className="logo" />
        </Link>
        <Link href="/cart" className="cart-link" aria-label={`Cart, ${items.length} ${items.length === 1 ? "item" : "items"}`} onClick={() => setOpen(false)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 4h2l2.4 11h10.4L20 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
          {items.length > 0 && <b>{items.length}</b>}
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
