import type { Metadata } from "next";
import { Container, CtaBand, Icon, PageHero, SectionHeading } from "@/components/ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/careers" },
  title: "Careers",
  description: "Build the future with SYNTRIX. We welcome engineers and technologists passionate about electronics, embedded systems, IoT, software, AI and product development.",
};

const areas: { icon: IconName; title: string }[] = [
  { icon: "chip", title: "Electronics and Electrical Engineering" },
  { icon: "box", title: "Embedded Systems" },
  { icon: "signal", title: "IoT and Wireless Technologies" },
  { icon: "code", title: "Software Development" },
  { icon: "cog", title: "AI and Automation" },
  { icon: "tool", title: "Product Design and Development" },
  { icon: "flask", title: "Research and Innovation" },
];

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build the Future With Us."
        text="Passionate about technology? We want to hear from you." />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Life at SYNTRIX" title="Innovation grows when curious minds can explore, experiment and create." />
          <div className="space-y-5 text-lg leading-relaxed text-body">
            <p>We welcome individuals who are passionate about electronics, engineering, software, technology and creative problem-solving.</p>
            <p>We particularly value people who are willing to learn, take initiative and turn ideas into practical solutions.</p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Areas of interest" title="Where you could contribute." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <div key={a.title} className="flex items-center gap-4 bg-white p-6">
                <Icon name={a.icon} className="h-7 w-7 shrink-0 text-gold" />
                <span className="font-medium text-navy">{a.title}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="max-w-4xl">
          <div className="border-l-2 border-gold pl-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Our philosophy</p>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-navy">We believe talent should not be limited by opportunity.</p>
            <p className="mt-5 text-lg leading-relaxed text-body">Our ambition is to build an environment where young engineers can gain practical experience, contribute to real projects and develop their potential.</p>
          </div>
        </Container>
      </section>

      <CtaBand title="Interested in a Career at SYNTRIX?" text="Send us your profile. Choose “Careers” as your area of interest and tell us about your experience and interests." label="Join Our Team" />
    </>
  );
}
