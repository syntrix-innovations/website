import type { Metadata } from "next";
import { Container, CtaBand, Eyebrow, PageHero } from "@/components/ui";
import { founders } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/founders" },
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
              <article key={f.number} className="border-t border-rule pt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{f.title}</p>
                <h2 className="mt-2 text-2xl font-semibold text-navy">{f.name || f.role}</h2>
                {f.name && <p className="mt-1 font-medium text-navy">{f.role}</p>}
                <p className="mt-3 text-sm text-body">{f.credential} · {f.experience}</p>
                <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-body">
                  {f.bio.map((para) => <p key={para}>{para}</p>)}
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
