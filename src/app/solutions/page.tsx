import type { Metadata } from "next";
import Link from "next/link";
import { Container, CtaBand, Icon, PageHero } from "@/components/ui";
import { capabilities } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/solutions" },
  title: "What We Do | Electronics, IoT, Software & Automation",
  description:
    "Electronics and embedded engineering, IoT development, ERP and enterprise software, automation, product R&D and technology consulting from SYNTRIX, Sri Lanka.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="What We Do" title="Engineering Intelligence Into Everyday Solutions."
        text="SYNTRIX brings together multiple technology disciplines to develop integrated solutions from concept to implementation." />

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Link key={c.slug} href={`/solutions/${c.slug}`} className="group relative flex flex-col bg-white p-8 transition-colors hover:bg-navy lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center bg-navy text-gold group-hover:bg-gold group-hover:text-navy"><Icon name={c.icon} className="h-7 w-7" /></span>
                  <span className="text-sm font-semibold text-navy/25 group-hover:text-white/30">0{i + 1}</span>
                </div>
                <h2 className="mt-8 text-xl font-semibold text-navy group-hover:text-white">{c.title}</h2>
                <p className="mt-3 leading-relaxed text-body group-hover:text-white/70">{c.short}</p>
                <ul className="mt-6 flex-1 space-y-2 text-sm text-navy/80 group-hover:text-white/60">
                  {c.items.slice(0, 3).map((it) => <li key={it} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{it}</li>)}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-gold">
                  Explore <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Have a Project in Mind?" text="Tell us about your challenge. We’ll help you find the right mix of electronics, IoT, software and automation to solve it." label="Discuss Your Project" />
    </>
  );
}
