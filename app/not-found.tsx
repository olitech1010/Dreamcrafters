import Link from "next/link";
import { company, whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="kicker">Coming soon</p>
        <h1 className="page-title">This page is not ready yet</h1>
        <p>We are building the site step by step. For help now, call {company.phone} or message us on WhatsApp.</p>
        <div className="buttons">
          <Link className="btn" href="/">Back to home</Link>
          <a className="btn btn-dark" href={whatsappLink("Hello Dream Crafters Designs, I have an enquiry.")}>WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
