import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { CsmEnquiry } from "@/components/csm-enquiry";
import { Footer, WhatsAppButton } from "@/components/ui";
import { CONTACT, founders, SITE_URL } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SYNTRIX | Technology, IoT, Engineering & Software Solutions",
    template: "%s | SYNTRIX",
  },
  description:
    "SYNTRIX (Pvt) Ltd is a Sri Lankan technology company building smart IoT products for agriculture, including AquaNex water monitoring and GrowNex greenhouse automation, with electronics, embedded systems, software and automation services.",
  applicationName: "SYNTRIX",
  keywords: [
    "SYNTRIX", "SYNTRIX Sri Lanka", "AquaNex", "GrowNex",
    "IoT Solutions Sri Lanka", "Smart Agriculture Sri Lanka", "Smart Water Monitoring Systems",
    "Paddy Field Water Level Monitoring", "Alternate Wetting and Drying", "Greenhouse Automation Sri Lanka",
    "Electronics Engineering Sri Lanka", "Embedded Systems Development", "Custom IoT Product Development",
    "Electronics Product Development", "Agricultural Automation Solutions", "ERP Software Solutions Sri Lanka",
    "Custom Software Development", "Technology Innovation Company Sri Lanka",
  ],
  authors: [{ name: "SYNTRIX (Pvt) Ltd", url: SITE_URL }],
  creator: "SYNTRIX (Pvt) Ltd",
  publisher: "SYNTRIX (Pvt) Ltd",
  category: "technology",
  openGraph: { siteName: "SYNTRIX", type: "website", locale: "en_LK" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#17181b" },
  ],
};

// Organization structured data for search engines (schema.org).
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SYNTRIX (Pvt) Ltd",
  alternateName: "SYNTRIX",
  url: SITE_URL,
  logo: `${SITE_URL}/logo/syntrix-logo-light.svg`,
  email: CONTACT.email,
  telephone: CONTACT.phone.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", streetAddress: "Park Rd", addressLocality: "Colombo 05", addressCountry: "LK" },
  founder: founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.title })),
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer service", email: CONTACT.email, telephone: CONTACT.phone.replace(/\s/g, ""), areaServed: "LK", availableLanguage: ["en"] }],
  sameAs: [CONTACT.linkedin, CONTACT.facebook, CONTACT.instagram].filter(Boolean),
};

// Runs before paint so the page never flashes the wrong theme. Saved choice wins, else the OS setting.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CsmEnquiry />
      </body>
    </html>
  );
}
