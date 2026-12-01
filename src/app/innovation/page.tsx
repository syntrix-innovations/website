import type { Metadata } from "next";
import { Button, Container, CtaBand, Eyebrow, Icon, PageHero, SectionHeading } from "@/components/ui";
import { process } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/innovation" },
  title: "Innovation & R&D",
  description: "How SYNTRIX turns ideas into real-world technology: identify, explore, engineer, prototype, validate, develop and scale.",
};

export default function InnovationPage() {
  return (
    <>
      <PageHero eyebrow="Innovation & R&D" title="From Ideas to Real-World Technology."
        text="Innovation is at the heart of SYNTRIX. Our research and development approach combines creativity, technical expertise and practical implementation." />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Our philosophy" title="Understand the problem. Explore the possibilities. Engineer the right solution." />
          <p className="text-lg leading-relaxed text-body">
            We believe that the best solutions are developed by understanding the problem, exploring possibilities and applying engineering knowledge to deliver practical results. Every product we build, including AquaNex, follows the same disciplined path from first idea to deployable technology.
          </p>
        </Container>
      </section>

      {/* Process timeline */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our development process" title="Six stages from concept to scale." center />
          <ol className="relative mx-auto mt-16 max-w-4xl">
            <span className="absolute bottom-0 left-6 top-0 w-px bg-gold/40 md:left-1/2" aria-hidden="true" />
            {process.map((p, i) => (
              <li key={p.title} className={`relative mb-10 flex gap-6 last:mb-0 md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-12" : "md:flex-row-reverse md:pr-12 md:text-right"}`}>
                <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center bg-navy text-sm font-semibold text-gold md:absolute md:top-0 ${i % 2 ? "md:-left-6" : "md:-right-6"}`}>
                  0{i + 1}
                </span>
                <div className="bg-white p-6 shadow-sm md:flex-1">
                  <h3 className="text-xl font-semibold text-navy">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-body">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Future innovators */}
      <section className="hero-grid bg-navy py-20 text-white lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Empowering future innovators</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Sri Lanka has enormous untapped engineering potential.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/70">
              <p>SYNTRIX aims to create opportunities for young people who are passionate about electronics, technology and innovation but may lack access to the resources and exposure needed to develop their skills.</p>
              <p>By encouraging collaboration, practical learning and product development, we want to help nurture the next generation of innovators.</p>
            </div>
            <Button href="/careers" className="mt-10">Join Our Team <Icon name="arrow" className="h-4 w-4" /></Button>
          </div>
          <blockquote className="border-l-2 border-gold pl-8 text-2xl font-medium leading-snug sm:text-3xl">
            “Our ambition is not just to develop technology. It is to develop the people who will create tomorrow’s technology.”
          </blockquote>
        </Container>
      </section>

      <CtaBand title="Have a Concept Worth Building?" text="From feasibility to working prototype, we can help you take an idea through research, engineering and validation." label="Discuss Your Idea" />
    </>
  );
}
