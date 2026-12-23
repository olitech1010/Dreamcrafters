import type { Metadata } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/inter";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { MotionProvider, ScrollProgress } from "./components/Motion";
import { CartProvider } from "@/lib/cart";
import { siteUrl } from "@/lib/siteUrl";
import { company, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Architects & Builders in Tema, Ghana | Dream Crafters", template: "%s | Dream Crafters Designs" },
  openGraph: { siteName: "Dream Crafters Designs", type: "website", locale: "en_GH", images: ["/og/default.jpg"] },
  description: "Architectural design, structural engineering, construction drawings and building construction in Tema, Greater Accra, Ghana.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <MotionProvider>
        <CartProvider>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="wa" href={whatsappLink("Hello Dream Crafters Designs, I have an enquiry.")} aria-label={`Chat on WhatsApp ${company.whatsapp}`}>WhatsApp</a>
        </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
