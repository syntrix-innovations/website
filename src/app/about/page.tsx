import type { Metadata } from "next";
import Link from "next/link";
import { Container, CtaBand, Eyebrow, Icon, PageHero } from "@/components/ui";
import { founders } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Us",
  description: "SYNTRIX (PVT) LTD is a Sri Lankan technology and innovation company bringing together engineering, electronics, software and innovative thinking.",
};

const values = ["Innovation", "Integrity", "Excellence", "Collaboration", "Accessibility", "Continuous Learning"];

// One simple column of text: who we are, vision and mission, values, founders.
function Block({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-rule py-12 md:grid-cols-[14rem_1fr] md:gap-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="space-y-4 text-lg leading-relaxed text-body">{children}</div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Innovation Driven by Engineering."
        text="SYNTRIX (PVT) LTD is a Sri Lankan technology company building intelligent, practical and accessible solutions." />

      <section className="py-16 lg:py-24">
        <Container className="max-w-5xl">
          <Block eyebrow="Who we are">
            <p>We bring together engineering, electronics, software and innovative thinking to create products and systems that solve real-world challenges, across product development, IoT, automation and digital technology.</p>
          </Block>

          <Block eyebrow="Vision">
            <p>To become a globally recognised technology and innovation company, developing intelligent solutions that improve lives and empower businesses.</p>
          </Block>

          <Block eyebrow="Mission">
            <p>To transform ideas into practical and accessible technology through engineering excellence, continuous innovation and collaboration.</p>
          </Block>

          <Block eyebrow="Core values">
            <p className="text-navy">{values.join(" · ")}</p>
          </Block>

          <Block eyebrow="Founders">
            <div className="grid gap-10 sm:grid-cols-2">
              {founders.map((f) => (
                <div key={f.number}>
                  <p className="text-xl font-semibold text-navy">{f.name}</p>
                  <p className="mt-1 text-sm text-body">{f.title}</p>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.12em] text-gold-dark">{f.role}</p>
                  <p className="mt-3 text-base">{f.credential}. {f.experience}.</p>
                </div>
              ))}
            </div>
            <Link href="/founders" className="inline-flex items-center gap-2 text-base font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-dark">
              Learn more <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Block>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
