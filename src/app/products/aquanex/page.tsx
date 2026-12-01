import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AquaNexIso, IsoSteps } from "@/components/aquanex-iso";
import { AwdGauge } from "@/components/awd-gauge";
import { AquaNexDashboard } from "@/components/aquanex-dashboard";
import { AquaNexExplode, AquaNexSpin } from "@/components/aquanex-explode";

export const metadata: Metadata = {
  alternates: { canonical: "/products/aquanex" },
  title: "AquaNex | Intelligent Water Monitoring & Management",
  description:
    "AquaNex by SYNTRIX brings visibility and control to agricultural water: field monitoring units, a central master unit and remote access from your phone or computer.",
};

// Stroke icons, 24x24 viewBox.
const icons = {
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  signal: "M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01",
  valve: "M3 12h5m8 0h5M8 8v8h8V8H8zM12 8V4m-3 0h6",
  chart: "M4 20V10m6 10V4m6 16v-8m4 8H2",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 16h.01",
  leaf: "M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7",
  layers: "m12 2 10 5-10 5L2 7l10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
  bell: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9m4.3 13a2 2 0 0 0 3.4 0",
  shield: "M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z",
  building: "M3 21h18M5 21V5l7-3 7 3v16M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  cloud: "M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  plus: "M12 5v14M5 12h14",
  check: "m5 12 5 5L20 7",
  arrow: "M5 12h14m-6-6 6 6-6 6",
};

function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${light ? "text-lime" : "text-brand-dark"}`}>
      {children}
    </p>
  );
}

const nav = [
  { href: "#how", label: "How it works" },
  { href: "#inside", label: "Inside" },
  { href: "#why", label: "Why it matters" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#applications", label: "Applications" },
  { href: "#faq", label: "FAQ" },
];

// From the brief: "Our Approach".
const pillars = [
  { icon: "chart", title: "More efficient monitoring", text: "Know what is happening in every field without walking to each one." },
  { icon: "phone", title: "More accessible information", text: "Water levels and field status wherever you are." },
  { icon: "leaf", title: "Smarter resource management", text: "Use water when and where it is needed." },
] as const;

const awdSteps = [
  { title: "Flood", reading: "Flooded", tone: "bg-sky-100 text-sky-800", text: "The field is irrigated to a shallow standing water level." },
  { title: "Let it dry", reading: "Drying", tone: "bg-mint text-brand-dark", text: "Water soaks in and drops below the soil surface. Roots grow deeper and the soil breathes." },
  { title: "Re-flood on time", reading: "Irrigate now", tone: "bg-amber-100 text-amber-800", text: "When the field has dried enough, AquaNex lets you know it's time to irrigate again." },
];

// Key capabilities from the brief, in plain language.
const capabilities = [
  { icon: "drop", title: "Remote water-level monitoring", text: "Check water levels without visiting the field." },
  { icon: "grid", title: "Distributed field monitoring", text: "Units across many fields, all reporting together." },
  { icon: "signal", title: "Wireless field network", text: "Field units talk to the master unit without cables." },
  { icon: "layers", title: "One central view", text: "Every connected device in one place." },
  { icon: "shield", title: "Device health", text: "See that each unit is connected and working." },
  { icon: "cloud", title: "Cloud access", text: "Data shared online so you can reach it remotely." },
  { icon: "bell", title: "Alerts & updates", text: "Be told when a field needs attention." },
  { icon: "plus", title: "Room to grow", text: "Add more monitoring and control applications over time." },
] as const;

const applications = [
  { icon: "layers", title: "Agricultural water management", text: "Visibility of water across paddy fields and water-management zones." },
  { icon: "valve", title: "Irrigation infrastructure", text: "Monitoring along channels, canals and irrigation networks." },
  { icon: "drop", title: "Water storage monitoring", text: "Tanks, reservoirs and storage levels, with alerts." },
  { icon: "globe", title: "Distributed monitoring networks", text: "Many field units reporting to one central system." },
  { icon: "building", title: "Estates & plantations", text: "One view of water across large agricultural operations." },
] as const;

const faqs = [
  {
    q: "What does AquaNex do?",
    a: "AquaNex monitors water levels in your fields and brings that information to one place, so you can see every field remotely and get told when one needs attention.",
  },
  {
    q: "What is Alternate Wetting and Drying (AWD)?",
    a: "AWD is a rice water-management practice where the paddy is flooded, allowed to dry until the water drops below the soil surface, then re-flooded. Done well, it saves irrigation water and reduces methane from flooded fields.",
  },
  {
    q: "Do I need to visit the fields to check them?",
    a: "No. Field units report on their own, and you can see water levels and device status on your phone or computer.",
  },
  {
    q: "How many units does a farm need?",
    a: "It depends on your field layout and how water moves across the farm. Our team helps you plan coverage for your site.",
  },
  {
    q: "Is it only for rice?",
    a: "AquaNex is built with paddy in mind, and the same approach works for irrigation networks, water storage and other distributed water monitoring.",
  },
  {
    q: "Can the system grow with us?",
    a: "Yes. The architecture is expandable, so more field units and further monitoring and control applications can be added over time.",
  },
];

export default function AquaNexPage() {
  return (
    <>
      {/* Product sub-navigation */}
      <div className="sticky top-18 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="shrink-0 text-sm font-bold text-ink">AquaNex <span className="font-normal text-muted">by SYNTRIX</span></p>
          <nav className="hidden items-center gap-1 md:flex" aria-label="AquaNex sections">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-mist hover:text-brand-dark">{l.label}</a>
            ))}
          </nav>
          <Link href="/contact" className="shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Request a demo</Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-4 lg:py-16">
          <div>
            <span className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-brand-dark shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
              Intelligent Water Monitoring &amp; Management
            </span>
            <h1 className="rise mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.6rem]" style={{ animationDelay: "0.1s" }}>
              Smarter water management.<br />
              <span className="text-brand">Powered by intelligence.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "0.2s" }}>
              AquaNex is an intelligent monitoring and control solution developed by SYNTRIX. It brings field monitoring units, wireless communication and central management together, so you can see water levels across your fields and get the information you need, remotely.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
              <Link href="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark">
                Request a demo <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#how" className="inline-flex items-center justify-center rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand-dark">
                See how it works
              </a>
            </div>
            <ul className="rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted" style={{ animationDelay: "0.4s" }}>
              {["Sense", "Connect", "Centralise", "Inform"].map((w) => (
                <li key={w} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-brand" />{w}</li>
              ))}
            </ul>
          </div>
          {/* Product stage: the real unit turning on a soft pedestal, with live readings around it */}
          <div className="rise relative mx-auto aspect-square w-full max-w-2xl" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,var(--color-mint),transparent)]" aria-hidden="true" />
            <div className="absolute inset-[13%] rounded-full border border-dashed border-brand/25" aria-hidden="true" />
            <div className="absolute inset-[24%] rounded-full border border-brand/10" aria-hidden="true" />
            <AquaNexSpin />

            <div className="absolute left-[2%] top-[14%] rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
              <p className="text-xs font-medium text-muted">Water level · Field 01</p>
              <p className="flex items-center gap-1.5 text-lg font-bold text-ink"><Icon name="drop" className="h-5 w-5 text-sky-500" />Normal</p>
            </div>
            <div className="absolute right-[2%] top-[46%] rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
              <p className="text-xs font-medium text-muted">Power</p>
              <p className="flex items-center gap-1.5 font-bold text-ink"><span className="h-2.5 w-2.5 rounded-full bg-gold" />Solar charging</p>
            </div>
            <div className="absolute bottom-[14%] left-[8%] rounded-2xl bg-brand-deeper px-4 py-3 text-white shadow-xl">
              <p className="text-xs text-lime">All field units</p>
              <p className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />Online</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works: isometric scene */}
      <section id="how" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">From the field to your phone.</h2>
            <p className="mt-4 text-lg text-muted">Field units watch the water, a master unit brings every field together, and you see it all from wherever you are.</p>
          </div>
          <div className="reveal mx-auto mt-10 max-w-4xl rounded-3xl bg-gradient-to-b from-mist to-white px-2 pt-6 sm:px-8">
            <AquaNexIso />
          </div>
          <div className="reveal mt-8">
            <IsoSteps />
          </div>
        </div>
      </section>

      {/* Inside: exploded 3D view of the real enclosure */}
      <AquaNexExplode />

      {/* Our approach */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="reveal flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-brand-dark"><Icon name={p.icon} /></div>
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-1 text-muted">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why it matters (AWD) */}
      <section id="why" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal grid gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Why water management matters</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">The right water, at the right time.</h2>
            </div>
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>Rice is usually grown in continuously flooded fields, which uses a lot of water and releases methane.</p>
              <p>Alternate Wetting &amp; Drying (AWD) lets fields dry out between irrigations. It saves water, but done by hand it means walking every field to check levels. AquaNex keeps watch for you.</p>
            </div>
          </div>

          <div className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,24rem)_1fr] lg:gap-14">
            <div className="reveal overflow-hidden rounded-3xl border border-line shadow-sm">
              <AwdGauge />
            </div>
            <div className="reveal">
              <p className="text-lg text-muted">AquaNex keeps an eye on the water in every field, even when it has soaked below the surface, and tells you when it&apos;s time to irrigate.</p>
              <ol className="mt-6 space-y-3">
                {awdSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint text-sm font-bold text-brand-dark">{i + 1}</span>
                    <div>
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-bold">{s.title}</span>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.tone}`}>{s.reading}</span>
                      </p>
                      <p className="mt-1 text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Key capabilities */}
      <section id="capabilities" className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Key capabilities</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to keep watch.</h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <div key={c.title} className="reveal group rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name={c.icon} />
                </div>
                <h3 className="mt-5 font-bold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="bg-brand-deepest py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow light>Web &amp; mobile</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Every field, in your pocket.</h2>
            <p className="mt-4 text-lg text-white/75">See water levels and the status of every connected field unit in one place, on your phone or computer.</p>
            <ul className="mt-8 space-y-3">
              {["Live view of every field", "Alerts when a field needs attention", "Status of every connected unit", "History to spot trends over the season"].map((f) => (
                <li key={f} className="flex items-center gap-3"><Icon name="check" className="h-5 w-5 text-lime" />{f}</li>
              ))}
            </ul>
          </div>
          <div className="reveal"><AquaNexDashboard /></div>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Designed for</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Built for agriculture, ready for more.</h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {applications.map((a) => (
              <div key={a.title} className="reveal rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <Icon name={a.icon} className="h-8 w-8 text-brand" />
                <h3 className="mt-4 font-bold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="reveal text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
          </div>
          <div className="reveal mt-12 divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white open:bg-mist">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold">
                  {f.q}
                  <span className="text-2xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden">
        <Image src="/images/paddy-field.jpg" alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-brand-deepest/85" />
        <div className="reveal relative mx-auto max-w-4xl px-4 py-24 text-center text-white sm:px-6">
          <Eyebrow light>Get started</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Make every drop count this season.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">Talk to the SYNTRIX team about a pilot on your fields. We&apos;ll help you plan coverage for your site.</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-semibold text-brand-deepest transition-colors hover:bg-white">
            Request a demo <Icon name="arrow" className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
