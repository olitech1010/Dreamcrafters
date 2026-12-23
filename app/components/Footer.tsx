import Link from "next/link";
import { company, nav, services, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/brand/logo-light.svg" alt="Dream Crafters Designs" className="logo" />
          <p><strong>We Design. We Engineer. We Build.</strong></p>
          <p>We Don&apos;t Just Design Buildings, We Craft Dreams That Last.</p>
        </div>
        <div>
          <h3>Quick links</h3>
          {nav.filter(([l]) => l !== "Custom Design").map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div>
          <h3>Services</h3>
          {services.map(([name, slug]) => <Link key={name} href={`/services#${slug}`}>{name}</Link>)}
        </div>
        <div>
          <h3>Contact</h3>
          <p>{company.location}</p>
          <a href={company.phoneHref}>Call {company.phone}</a>
          <a href={whatsappLink("Hello Dream Crafters Designs, I have an enquiry.")}>WhatsApp {company.whatsapp}</a>
        </div>
      </div>
      <div className="wrap legal">© 2026 Dream Crafters Designs. All Rights Reserved.</div>
    </footer>
  );
}
