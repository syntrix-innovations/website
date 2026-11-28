import type { Metadata } from "next";
import { Container, CtaBand, Eyebrow, PageHero } from "@/components/ui";
import { founders } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Founders",
  description: "The minds behind SYNTRIX: complementary expertise in electronics engineering, software and product development.",
};

export default function FoundersPage() {
  return (
    <>
      <PageHero eyebrow="The Minds Behind SYNTRIX" title="Different Expertise. One Shared Vision."
        text="SYNTRIX is built on a shared belief that engineering, technology and innovation can create meaningful opportunities and solve real-world challenges." />

      <section className="py-20 lg:py-28">
        <Container>
          <p className="max-w-3xl text-lg leading-relaxed text-body">
            The company’s leadership brings together complementary academic backgrounds, technical knowledge and professional experience, creating a strong foundation for product development and technological innovation.
          </p>

          <div className="mt-16 space-y-8">
            {founders.map((f) => (
              <article key={f.number} className="grid border border-rule lg:grid-cols-[20rem_1fr]">
                {/* Placeholder until approved founder photographs are supplied */}
                <div className="hero-grid flex flex-col justify-between bg-navy p-8 text-white">
                  <span className="text-7xl font-semibold text-gold/90">{f.number}</span>
                  <div className="mt-10">
                    <p className="text-xs uppercase tracking-[0.2em] text-gold">Founder {f.number}</p>
                    <p className="mt-2 text-xl font-semibold">{f.role}</p>
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-paper px-3 py-1.5 text-sm font-medium text-navy">{f.credential}</span>
                    <span className="bg-paper px-3 py-1.5 text-sm font-medium text-navy">{f.experience}</span>
                  </div>
                  <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
                    {f.bio.map((para) => <p key={para}>{para}</p>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <Container className="max-w-4xl text-center">
          <Eyebrow className="justify-center">Our shared vision</Eyebrow>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Different Perspectives. Complementary Expertise. One Ambition.</h2>
          <p className="mt-6 text-lg leading-relaxed text-body">Together, we combine engineering, software and innovation to transform ideas into intelligent solutions and build technology that contributes to a better-connected world.</p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
