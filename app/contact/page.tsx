import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { PageHero } from "../components/Blocks";
import { Reveal } from "../components/Motion";
import { company, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call 059 351 2256 or WhatsApp 050 881 9351. Dream Crafters Designs, Lashibi, Tema, Greater Accra, Ghana.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero image="hero-store" kicker="Contact us" title="Let's talk about your next project" text="Ask about drawings, design services or construction." />
      <section className="section">
        <div className="wrap contact">
          <Reveal>
            <h2>{company.name}</h2>
            <ul className="details">
              <li><b>Visit</b>{company.location}</li>
              <li><b>Call</b><a href={company.phoneHref}>{company.phone}</a></li>
              <li><b>WhatsApp</b><a href={whatsappLink("Hello Dream Crafters Designs, I have an enquiry.")}>{company.whatsapp}</a></li>
            </ul>
          </Reveal>
          <Reveal delay={0.12}><ContactForm /></Reveal>
        </div>
      </section>
      <iframe className="map" title="Map of Lashibi, Tema" loading="lazy" src="https://www.google.com/maps?q=Lashibi,+Tema,+Ghana&output=embed" />
    </>
  );
}
