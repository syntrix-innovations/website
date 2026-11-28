import Image from "next/image";
import Link from "next/link";
import { Button, Container, CtaBand, Eyebrow, Icon, SectionHeading } from "@/components/ui";
import { HeroCircuit } from "@/components/hero-circuit";
import { capabilities, founders, industries, process, whySyntrix } from "@/lib/site";

const ticker = [
  "Embedded Firmware", "Circuit Design", "Sensor Networks", "LoRa · NB-IoT · Cellular", "Cloud Platforms",
  "ERP Systems", "Process Automation", "Remote Monitoring", "Rapid Prototyping", "Data & Analytics", "AI-Assisted Workflows",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-grid relative overflow-hidden bg-navy text-white">
        <div className="drift pointer-events-none absolute -right-32 -top-40 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#1b3a6b]/40 blur-3xl" aria-hidden="true" />
        <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <span className="rule-draw h-px w-8 bg-gold" aria-hidden="true" />
              Technology &amp; Innovation Company
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[4rem]">
              <span className="rise block" style={{ animationDelay: "0.1s" }}>Engineering Ideas.</span>
              <span className="rise block bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent" style={{ animationDelay: "0.25s" }}>
                Creating Intelligent Solutions.
              </span>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/75" style={{ animationDelay: "0.4s" }}>
              At SYNTRIX, we transform ideas into meaningful technology. Through engineering, innovation and intelligent development, we create practical solutions that address real-world challenges and contribute to a smarter, more connected future.
            </p>
            <p className="rise mt-4 max-w-xl text-white/55" style={{ animationDelay: "0.5s" }}>
              From electronic systems and IoT technologies to enterprise software and intelligent automation, we bring ideas to life.
            </p>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.6s" }}>
              <Button href="/solutions" className="group shadow-lg shadow-gold/20">
                Explore Our Solutions <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href="/contact" variant="outline">Discuss Your Project</Button>
            </div>
          </div>

          <div className="rise" style={{ animationDelay: "0.3s" }}>
            <HeroCircuit />
          </div>
        </Container>
      </section>

      {/* Capability ticker */}
      <section className="marquee-wrap overflow-hidden border-y border-white/10 bg-navy-900 py-5" aria-label="What we work with">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {ticker.map((t) => (
                <li key={t} className="flex items-center whitespace-nowrap px-8 text-sm font-medium uppercase tracking-[0.18em] text-white/60">
                  <span className="mr-8 h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />{t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal"><SectionHeading eyebrow="Who we are" title="Technology With Purpose. Innovation Without Limits." /></div>
          <div className="reveal space-y-5 text-lg leading-relaxed text-body">
            <p>We believe technology should do more than solve problems. It should create opportunities, improve efficiency and make a meaningful difference in people’s lives.</p>
            <p>SYNTRIX is a technology and innovation company focused on developing intelligent products, engineering solutions and digital systems. Our approach combines technical knowledge, practical experience and creative thinking to turn concepts into reliable, scalable solutions.</p>
            <p>Whether developing our own products or collaborating with businesses to solve complex challenges, we focus on delivering technology that creates lasting value.</p>
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-dark">
              More about SYNTRIX <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our capabilities" title="Bringing Technology, Engineering and Innovation Together." />
            <Button href="/solutions" variant="ghost" className="shrink-0">Discover Our Capabilities <Icon name="arrow" className="h-4 w-4" /></Button>
          </div>
          <div className="mt-14 grid border-l border-t border-rule bg-white sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Link key={c.slug} href={`/solutions/${c.slug}`} className="reveal group relative border-b border-r border-rule p-8 transition-colors hover:bg-navy lg:p-10">
                <div className="flex items-start justify-between">
                  <Icon name={c.icon} className="h-9 w-9 text-gold" />
                  <span className="text-sm font-semibold text-navy/30 group-hover:text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold text-navy group-hover:text-white">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-body group-hover:text-white/70">{c.short}</p>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured product: AquaNex */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative">
            <Image src="/images/platform-overview.jpg" alt="AquaNex platform: field sensors, pump station, cloud platform and dashboard in a paddy field" width={1280} height={720} className="h-auto w-full shadow-2xl" />
            <div className="absolute -bottom-6 -right-2 hidden bg-navy px-6 py-5 text-white shadow-xl sm:block lg:-right-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Featured product</p>
              <p className="mt-1 text-lg font-semibold">AquaNex by SYNTRIX</p>
            </div>
          </div>
          <div className="reveal">
            <Eyebrow>Introducing AquaNex</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Smarter Water Management. Powered by Intelligence.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>AquaNex is an intelligent distributed monitoring and control solution developed by SYNTRIX. It combines field-level monitoring devices, wireless communication and centralized management to bring greater visibility and control to water management operations.</p>
              <p>Users can monitor water levels, observe connected field devices and receive information remotely through an integrated architecture.</p>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Remote water-level monitoring", "Distributed field units", "Centralized master unit", "Alerts & cloud data"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-navy"><Icon name="check" className="h-5 w-5 text-gold" />{f}</li>
              ))}
            </ul>
            <Button href="/products/aquanex" variant="navy" className="mt-10">Discover AquaNex <Icon name="arrow" className="h-4 w-4" /></Button>
          </div>
        </Container>
      </section>

      {/* Why SYNTRIX */}
      <section className="hero-grid bg-navy py-20 text-white lg:py-28">
        <Container>
          <div className="reveal"><SectionHeading eyebrow="Why SYNTRIX?" title="Ideas Are Everywhere. Engineering Makes Them Possible." dark center /></div>
          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {whySyntrix.map((w) => (
              <div key={w.title} className="reveal group bg-navy p-8 transition-colors hover:bg-navy-700">
                <Icon name={w.icon} className="h-8 w-8 text-gold transition-transform duration-300 group-hover:-translate-y-1" />
                <h3 className="mt-6 text-lg font-semibold">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{w.text}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-20 grid items-center gap-8 border-t border-white/10 pt-14 lg:grid-cols-[auto_1fr] lg:gap-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Our Vision</p>
            <p className="text-2xl font-medium leading-snug sm:text-3xl">
              Building a Smarter, More Connected World. <span className="text-white/55">We envision a future where intelligent technology is accessible, practical and beneficial to everyone.</span>
            </p>
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Industries we serve" title="Technology Across Industries." text="Adaptable technologies for different industries and operational environments." />
            <Button href="/industries" variant="ghost" className="shrink-0">View Industries <Icon name="arrow" className="h-4 w-4" /></Button>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="reveal group flex gap-5 border border-rule p-6 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-gold"><Icon name={ind.icon} /></div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-gold-dark">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{ind.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Innovation & R&D */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="reveal">
              <SectionHeading eyebrow="Innovation & R&D" title="From Ideas to Real-World Technology." text="Innovation is at the heart of SYNTRIX. The best solutions come from understanding the problem, exploring possibilities and applying engineering knowledge to create something meaningful." />
              <Button href="/innovation" variant="navy" className="mt-9">Our Approach <Icon name="arrow" className="h-4 w-4" /></Button>
            </div>
            <ol className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {process.map((p, i) => (
                <li key={p.title} className="reveal bg-paper p-6">
                  <span className="text-3xl font-semibold text-gold">0{i + 1}</span>
                  <h3 className="mt-3 font-semibold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Founders */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="reveal"><SectionHeading eyebrow="The minds behind SYNTRIX" title="Different Expertise. One Shared Vision." text="Complementary academic backgrounds, technical knowledge and professional experience, creating a strong foundation for product development and technological innovation." center /></div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {founders.map((f) => (
              <div key={f.number} className="reveal border-t-2 border-gold bg-paper p-8 transition-shadow hover:shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Founder {f.number}</p>
                <h3 className="mt-3 text-xl font-semibold text-navy">{f.role}</h3>
                <p className="mt-4 text-sm font-medium text-navy">{f.credential}</p>
                <p className="text-sm text-body">{f.experience}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/founders" className="inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-dark">
              Meet the founders <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
