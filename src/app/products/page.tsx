import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button, Container, CtaBand, Eyebrow, Icon, PageHero, SectionHeading } from "@/components/ui";
import { GreenhouseIso } from "@/components/greenhouse-iso";
import { AquaNexSpin } from "@/components/aquanex-explode";
import { products, type IconName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Products & Solutions",
  description: "Technology products developed by SYNTRIX, including AquaNex for water monitoring and GrowNex for greenhouse automation.",
};

const roadmap: { icon: IconName; title: string }[] = [
  { icon: "plant", title: "Smart agriculture" },
  { icon: "leaf", title: "Environmental monitoring" },
  { icon: "factory", title: "Industrial IoT" },
  { icon: "chip", title: "Intelligent electronic systems" },
  { icon: "cog", title: "Business automation" },
  { icon: "grid", title: "Connected infrastructure" },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Products & Solutions" title="Technology Developed With Purpose."
        text="At SYNTRIX, product development begins with identifying a real need and engineering a practical solution. We develop our own technology products and integrated solutions with a focus on reliability, usability and scalability." />

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our products" title="Products engineered by SYNTRIX." />
          <div className="mt-14 space-y-10">
            {products.map((p, i) => (
              <article key={p.slug} className="grid overflow-hidden border border-rule lg:grid-cols-2">
                <Link href={p.href} className={`relative block min-h-72 ${p.slug === "aquanex" ? "bg-[radial-gradient(closest-side,var(--color-mint),transparent)] max-lg:aspect-square" : p.image ? "" : "flex items-center bg-mist p-6"} ${i % 2 ? "lg:order-2" : ""}`}>
                  {p.slug === "aquanex"
                    ? <AquaNexSpin />
                    : p.image
                    ? <Image src={p.image} alt={`${p.name} overview`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    : <GreenhouseIso scene="overview" />}
                </Link>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Product 0{i + 1}</p>
                  <h2 className="mt-3 text-4xl font-semibold tracking-tight text-navy">{p.name}</h2>
                  <p className="mt-1 text-lg text-gold-dark">{p.tagline}</p>
                  <p className="mt-5 text-lg leading-relaxed text-body">{p.text}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 text-navy"><Icon name="check" className="h-5 w-5 shrink-0 text-gold" />{h}</li>
                    ))}
                  </ul>
                  <Button href={p.href} variant="navy" className="mt-9 self-start">Explore {p.name} <Icon name="arrow" className="h-4 w-4" /></Button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 border-l-2 border-gold bg-paper p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Our approach</p>
            <p className="mt-2 text-navy">Develop technology that makes monitoring more efficient, information more accessible and resource management smarter.</p>
          </div>
        </Container>
      </section>

      <section id="roadmap" className="hero-grid bg-navy py-20 text-white lg:py-28">
        <Container>
          <SectionHeading eyebrow="More innovations" title="The Next Generation of SYNTRIX Products" text="Our product development roadmap explores opportunities across these areas. New products and solutions will be introduced as they progress through development." dark />
          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {roadmap.map((r) => (
              <div key={r.title} className="flex items-center gap-5 bg-navy p-8">
                <Icon name={r.icon} className="h-8 w-8 shrink-0 text-gold" />
                <span className="text-lg font-medium">{r.title}</span>
                <span className="ml-auto shrink-0 text-xs uppercase tracking-[0.15em] text-white/35">In development</span>
              </div>
            ))}
          </div>
          <Eyebrow className="mt-14">Need something that doesn’t exist yet?</Eyebrow>
          <p className="mt-4 max-w-2xl text-white/70">We also develop custom products around your requirements, from concept and prototype to production-ready design.</p>
          <Button href="/solutions/research" variant="outline" className="mt-6">Research & Product Development</Button>
        </Container>
      </section>

      <CtaBand title="Interested in Our Products?" text="Talk to us about deployments, distribution partnerships or developing a product around your own requirements." label="Talk to Our Team" />
    </>
  );
}
