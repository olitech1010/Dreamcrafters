import type { Metadata } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { MotionProvider, ScrollProgress } from "./components/Motion";
import { company, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dreamcraftersdesigns.com"),
  title: { default: "Dream Crafters Designs | Architecture, Engineering & Construction in Ghana", template: "%s | Dream Crafters Designs" },
  description: "Architectural design, structural engineering, construction drawings and building construction in Tema, Greater Accra, Ghana.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <MotionProvider>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="wa" href={whatsappLink("Hello Dream Crafters Designs, I have an enquiry.")} aria-label={`Chat on WhatsApp ${company.whatsapp}`}>WhatsApp</a>
        </MotionProvider>
      </body>
    </html>
  );
}
