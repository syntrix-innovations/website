import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { Footer, WhatsAppButton } from "@/components/ui";
import { SITE_URL } from "@/lib/site";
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
    "SYNTRIX is a technology and innovation company developing intelligent IoT systems, electronic products, automation technologies and enterprise software solutions.",
  keywords: [
    "IoT Solutions Sri Lanka",
    "Electronics Engineering Sri Lanka",
    "Embedded Systems Development",
    "Custom IoT Product Development",
    "ERP Software Solutions Sri Lanka",
    "Agricultural Automation Solutions",
    "Smart Water Monitoring Systems",
    "Electronics Product Development",
    "Technology Innovation Company Sri Lanka",
    "Custom Software Development",
  ],
  openGraph: { siteName: "SYNTRIX", type: "website", locale: "en_LK" },
};

// Runs before paint so the page never flashes the wrong theme. Saved choice wins, else the OS setting.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
