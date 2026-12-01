import type { Metadata } from "next";
import Link from "next/link";
import { GreenhouseIso, type GreenhouseScene } from "@/components/greenhouse-iso";
import { ModulePicker, type GrowModule } from "@/components/module-picker";
import { Icon } from "@/components/ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/products/grownex" },
  title: "GrowNex | Intelligent Greenhouse Automation",
  description:
    "GrowNex by SYNTRIX is a modular greenhouse controller: it watches air, soil and water, and runs fans, roof vents, misting and irrigation automatically, with alerts on your phone.",
};

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${light ? "text-lime" : "text-brand-dark"}`}>{children}</p>;
}

const nav = [
  { href: "#story", label: "How it works" },
  { href: "#modules", label: "Modules" },
  { href: "#features", label: "Features" },
  { href: "#applications", label: "Applications" },
  { href: "#faq", label: "FAQ" },
];

// The story, one scene per module.
const story: { scene: GreenhouseScene; step: string; title: string; text: string; points: string[] }[] = [
  {
    scene: "climate",
    step: "Climate",
    title: "Too warm? The greenhouse cools itself.",
    text: "Sensors keep watch on air temperature, humidity, light and CO₂. When it gets too hot, GrowNex opens the roof vent and starts the fans, then closes up again as it cools.",
    points: ["Roof vents and shade screens move on their own", "Fans speed up as it warms", "Heaters keep cold nights safe"],
  },
  {
    scene: "mist",
    step: "Mist",
    title: "Air too dry? A fine mist brings it back.",
    text: "When humidity drops, GrowNex starts the pressure pump and opens the mist valve. A fine mist cools the air and lifts humidity, then stops when the target is reached.",
    points: ["Mist valve only opens while the pump is running", "Short bursts, so leaves never stay wet", "Works with foggers too"],
  },
  {
    scene: "irrigate",
    step: "Irrigation",
    title: "Soil drying out? Each plant gets a drink.",
    text: "Soil moisture probes tell GrowNex when the beds are drying. It opens the drip valve and runs the irrigation pump, and always stops on its own after a safe time.",
    points: ["Drip valves for each bed or zone", "Run by moisture, by schedule, or both", "Water flow is measured, so leaks are caught"],
  },
  {
    scene: "feed",
    step: "Nutrients",
    title: "Keep the feed right, and the tank full.",
    text: "For hydroponics and fertigation, GrowNex checks nutrient strength, pH, water temperature and tank level, and warns you before the tank runs low.",
    points: ["Nutrient strength and pH at a glance", "Low-tank warning before it runs dry", "History to fine-tune your recipe"],
  },
];

const modules: GrowModule[] = [
  { id: "core", name: "GrowNex Core", icon: "chip", required: true, text: "The zone controller with its own display, power backup and the GrowNex app for your phone and computer.", items: ["Zone controller & display", "App, alerts & history", "Rules, schedules & profiles", "Power backup"] },
  { id: "climate", name: "Climate", icon: "sun", text: "Air temperature, humidity, light and CO₂, with fans, roof vents, shade screens and heaters.", items: ["Climate sensors", "Fans", "Roof vents", "Shade screens", "Heaters"] },
  { id: "mist", name: "Mist control", icon: "sparkle", text: "Mist lines and foggers with a pressure pump, to cool the air and keep humidity up.", items: ["Pressure pump", "Mist valves", "Foggers"] },
  { id: "irrigate", name: "Valve & irrigation", icon: "valve", text: "Soil moisture probes, drip valves, irrigation pump and water flow measurement.", items: ["Soil moisture probes", "Drip valves", "Irrigation pump", "Flow meter"] },
  { id: "feed", name: "Nutrients", icon: "flask", text: "Nutrient strength, pH, water temperature and tank level, with a low-tank alert.", items: ["Nutrient & pH probes", "Water temperature", "Tank level & low-tank alert"] },
];

const measures = ["Air temperature", "Humidity", "Light", "CO₂", "Soil moisture", "Nutrient strength", "pH", "Water temperature", "Tank level", "Water flow"];
const controls = ["Exhaust & circulation fans", "Roof vents", "Shade screens", "Heaters", "Pressure pump", "Mist valves & foggers", "Irrigation pump", "Drip valves", "Grow lights", "CO₂ dosing"];

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "refresh", title: "Automation profiles", text: "Save the right settings for each crop or season and switch in one tap." },
  { icon: "cog", title: "Rules & schedules", text: "“If it’s over 30°C, open the vent.” Or run the mist every morning at 10." },
  { icon: "bell", title: "Alerts", text: "Hear about heat, dry soil, a low tank or a power cut straight away." },
  { icon: "shield", title: "Built-in safety", text: "Pumps and heaters always switch off after a safe time, even if the connection drops." },
  { icon: "battery", title: "Power backup", text: "Keeps reporting during power cuts and tells you when it is running on battery." },
  { icon: "users", title: "For the whole team", text: "Share the greenhouse with your staff, each with the right level of access." },
];

const applications: { icon: IconName; title: string; text: string }[] = [
  { icon: "plant", title: "Greenhouses", text: "Glass and poly greenhouses of any size, one zone or many." },
  { icon: "leaf", title: "Net & poly houses", text: "Climate, misting and drip irrigation for protected cultivation." },
  { icon: "drop", title: "Hydroponics", text: "Nutrient, pH and tank monitoring alongside climate control." },
  { icon: "grid", title: "Nurseries", text: "Gentle misting and steady humidity for seedlings and cuttings." },
  { icon: "flask", title: "Research & trials", text: "Repeatable conditions and a complete history for every trial." },
];

const faqs = [
  { q: "What does GrowNex do?", a: "GrowNex watches the conditions in your greenhouse and runs the equipment for you: fans, roof vents, misting, irrigation and more. You see everything on your phone and get an alert when something needs attention." },
  { q: "Do I have to buy every module?", a: "No. Every setup starts with GrowNex Core, then you add only the modules you need. You can add more later without replacing anything." },
  { q: "Can I still control things by hand?", a: "Yes. Switch any fan, valve or pump from the app at any time, or let the rules and schedules do it for you." },
  { q: "What happens if the internet goes down?", a: "The controller keeps running your rules on site and its built-in safety limits stay active. Readings catch up when the connection returns." },
  { q: "Can one system run more than one greenhouse?", a: "Yes. Each greenhouse or zone gets its own controller, and you see them all together in one app." },
  { q: "Will it work with my existing fans and pumps?", a: "In most cases, yes. Our team checks your equipment and plans the setup with you." },
];

export default function GrowNexPage() {
  return (
    <>
      {/* Product sub-navigation */}
      <div className="sticky top-18 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="shrink-0 text-sm font-bold text-ink">GrowNex <span className="font-normal text-muted">by SYNTRIX</span></p>
          <nav className="hidden items-center gap-1 md:flex" aria-label="GrowNex sections">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-mist hover:text-brand-dark">{l.label}</a>
            ))}
          </nav>
          <Link href="/contact" className="shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Request a demo</Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div>
            <span className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-brand-dark shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
              Intelligent Greenhouse Automation
            </span>
            <h1 className="rise mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl" style={{ animationDelay: "0.1s" }}>
              The right climate.<br />
              <span className="text-brand">Every hour of every day.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "0.2s" }}>
              GrowNex is a modular greenhouse controller developed by SYNTRIX. It watches the air, soil and water, and runs your fans, roof vents, misting and irrigation for you, so your crop gets what it needs even when you are not there.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
              <a href="#modules" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark">
                Build your setup <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#story" className="inline-flex items-center justify-center rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand-dark">
                See how it works
              </a>
            </div>
            <ul className="rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted" style={{ animationDelay: "0.4s" }}>
              {["Climate", "Mist", "Irrigation", "Nutrients"].map((w) => (
                <li key={w} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-brand" />{w}</li>
              ))}
            </ul>
          </div>
          <div className="rise rounded-3xl bg-white/60 p-2 ring-1 ring-line sm:p-4" style={{ animationDelay: "0.25s" }}>
            <GreenhouseIso scene="overview" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">A day in a GrowNex greenhouse.</h2>
            <p className="mt-4 text-lg text-muted">Sensors notice, GrowNex acts, and you stay informed. Here is what happens when conditions change.</p>
          </div>
          <div className="mt-16 space-y-20 lg:space-y-28">
            {story.map((s, i) => (
              <div key={s.scene} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`reveal rounded-3xl bg-gradient-to-b from-mist to-white p-2 ring-1 ring-line sm:p-4 ${i % 2 ? "lg:order-2" : ""}`}>
                  <GreenhouseIso scene={s.scene} />
                </div>
                <div className="reveal">
                  <p className="flex items-center gap-3 text-sm font-bold text-brand">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint text-brand-dark">{i + 1}</span>
                    {s.step}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{s.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-ink"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Modular by design</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Start with what you need. Add the rest later.</h2>
            <p className="mt-4 text-lg text-muted">Every setup starts with GrowNex Core. Pick a package or choose modules one by one.</p>
          </div>
          <div className="mt-12">
            <ModulePicker modules={modules} />
          </div>
        </div>
      </section>

      {/* Measures & controls */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          {[{ title: "What it watches", icon: "eye" as IconName, list: measures }, { title: "What it runs", icon: "cog" as IconName, list: controls }].map((b) => (
            <div key={b.title} className="reveal rounded-3xl border border-line bg-white p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-brand-dark"><Icon name={b.icon} className="h-5 w-5" /></span>
                <h2 className="text-2xl font-bold text-ink">{b.title}</h2>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {b.list.map((m) => <li key={m} className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink ring-1 ring-line">{m}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-brand-deepest py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal max-w-3xl">
            <Eyebrow light>Smart and safe</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Set it up once. It looks after the rest.</h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="reveal bg-brand-deepest p-8">
                <Icon name={f.icon} className="h-7 w-7 text-lime" />
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-white/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Designed for</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Wherever plants grow under cover.</h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {applications.map((a) => (
              <div key={a.title} className="reveal rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <Icon name={a.icon} className="h-8 w-8 text-brand" />
                <h3 className="mt-4 font-bold text-ink">{a.title}</h3>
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
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Frequently asked questions</h2>
          </div>
          <div className="reveal mt-12 divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white open:bg-mist">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold text-ink">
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
      <section className="bg-brand-deeper">
        <div className="reveal mx-auto max-w-4xl px-4 py-20 text-center text-white sm:px-6">
          <Eyebrow light>Get started</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Let your greenhouse look after itself.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">Tell us about your greenhouse and crop. We&apos;ll help you choose the right modules and plan the setup.</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-semibold text-brand-deepest transition-colors hover:bg-white">
            Request a demo <Icon name="arrow" className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
