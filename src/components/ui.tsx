import Image from "next/image";
import Link from "next/link";
import { capabilities, CONTACT, products, quickLinks, TAGLINE, type IconName } from "@/lib/site";

// 24x24 stroke icons.
const paths: Record<IconName, string> = {
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4",
  signal: "M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M1.5 9a15 15 0 0 1 21 0",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16",
  cog: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  flask: "M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10",
  handshake: "m11 17 2 2a1 1 0 1 0 3-3m-2-2 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5 5 0 0 1 6.1-.8l.5.3a2 2 0 0 0 1.4.3L21 3m0 8-1 1M3 3l1 1M3 13l6.5 6.5a1 1 0 1 0 3-3",
  plant: "M7 20h10M12 20V10m0 0C12 6 9 4 5 4c0 4 3 6 7 6zm0 0c0-3 2-5 6-5 0 3-2 5-6 5",
  factory: "M2 20h20M4 20V10l5 3V10l5 3V6h6v14M17 10h1m-1 4h1",
  grid: "M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  building: "M3 21h18M5 21V5l7-3 7 3v16M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1",
  leaf: "M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7",
  sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  check: "m5 12 5 5L20 7",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-4a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm0-4a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 22l5-3 5 3-1.2-8.1",
  tool: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z",
  refresh: "M21 12a9 9 0 0 1-15.5 6.2L3 16m0 5v-5h5M3 12a9 9 0 0 1 15.5-6.2L21 8m0-5v5h-5",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  pin: "M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm13 10v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  layers: "m12 2 10 5-10 5L2 7l10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
  valve: "M3 12h5m8 0h5M8 8v8h8V8H8zM12 8V4m-3 0h6",
  chart: "M4 20V10m6 10V4m6 16v-8m4 8H2",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2m0 18v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M1 12h2m18 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  shield: "M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z",
  battery: "M3 7h15v10H3zM21 10v4M7 10v4m4-4v4",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20",
  bell: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9m4.3 13a2 2 0 0 0 3.4 0",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3",
  wrench: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z",
  box: "M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8",
  rocket: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2zM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0m1 7v5s3-.6 4-2c1.1-1.6 0-5 0-5",
};

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold ${className}`}>
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, text, center = false, dark = false }: {
  eyebrow: string; title: string; text?: string; center?: boolean; dark?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-body"}`}>{text}</p>}
    </div>
  );
}

const btn = {
  gold: "bg-gold text-navy hover:bg-gold-light",
  outline: "border border-white/30 text-white hover:border-gold hover:text-gold",
  navy: "bg-navy text-white hover:bg-navy-700",
  ghost: "border border-navy/20 text-navy hover:border-navy",
};

export function Button({ href, children, variant = "gold", className = "" }: {
  href: string; children: React.ReactNode; variant?: keyof typeof btn; className?: string;
}) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors ${btn[variant]} ${className}`}>
      {children}
    </Link>
  );
}

/** Navy hero used at the top of every inner page. */
export function PageHero({ eyebrow, title, text, children }: {
  eyebrow: string; title: string; text?: string; children?: React.ReactNode;
}) {
  return (
    <section className="hero-grid relative overflow-hidden bg-navy text-white">
      <Container className="relative py-20 lg:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>}
        {children}
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Discuss Your Requirements with Our Team.",
  text = "Whether you are a business looking for a technology solution, an organisation exploring automation or an individual with an innovative idea, our engineering team is ready to help you define and deliver the right solution.",
  label = "Start a Conversation",
  href = "/contact",
}: { title?: string; text?: string; label?: string; href?: string }) {
  return (
    <section className="bg-navy">
      <Container className="py-20 lg:py-24">
        <div className="reveal relative overflow-hidden border border-gold/30 px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">{text}</p>
          <Button href={href} className="mt-9">{label} <Icon name="arrow" className="h-4 w-4" /></Button>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  const socials = [
    { label: "LinkedIn", href: CONTACT.linkedin },
    { label: "Facebook", href: CONTACT.facebook },
    { label: "Instagram", href: CONTACT.instagram },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-white/10 bg-navy-900 text-white/60">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.8fr]">
        <div>
          {/* The SVG has empty space left (~8px) and below (~12px) the mark at this size; pull the tagline in tight. */}
          <Image src="/logo/syntrix-logo-dark.svg" alt="SYNTRIX" width={1600} height={280} className="-ml-2 h-9 w-auto" />
          <p className="mt-0.5 text-xs font-medium tracking-wide text-gold">{TAGLINE}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">Engineering ideas into intelligent products, connected technologies and practical digital solutions.</p>
          <div className="mt-6 space-y-2 text-sm">
            <p className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-gold" />{CONTACT.location}</p>
            {CONTACT.email && <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-gold"><Icon name="mail" className="h-4 w-4 text-gold" />{CONTACT.email}</a>}
            {CONTACT.phone && <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-gold"><Icon name="phone" className="h-4 w-4 text-gold" />{CONTACT.phone}</a>}
          </div>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-4 text-sm">
              {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{s.label}</a>)}
            </div>
          )}
        </div>
        <FooterCol title="Quick Links" links={quickLinks} />
        <FooterCol title="Our Solutions" links={capabilities.map((c) => ({ href: `/solutions/${c.slug}`, label: c.title }))} />
        <FooterCol title="Our Products" links={products.map((p) => ({ href: p.href, label: p.name }))} />
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SYNTRIX INNOVATIONS (PVT) LTD. All Rights Reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => <li key={l.href + l.label}><Link href={l.href} className="transition-colors hover:text-gold">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

export function WhatsAppButton() {
  if (!CONTACT.whatsapp) return null;
  return (
    <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with SYNTRIX on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z" /></svg>
    </a>
  );
}
