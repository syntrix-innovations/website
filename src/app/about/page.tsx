import type { Metadata } from "next";
import { Button, Container, CtaBand, Eyebrow, Icon, PageHero, SectionHeading } from "@/components/ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "SYNTRIX (PVT) LTD is a Sri Lankan technology and innovation company bringing together engineering, electronics, software and innovative thinking.",
};

const mission = [
  "Develop intelligent products that address real-world challenges.",
  "Make advanced technology more accessible and affordable.",
  "Deliver reliable engineering and digital solutions.",
  "Encourage research, creativity and technical development.",
  "Create opportunities for emerging engineering talent.",
  "Build partnerships that support innovation and sustainable growth.",
];

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "sparkle", title: "Innovation", text: "We challenge conventional thinking and explore better possibilities." },
  { icon: "shield", title: "Integrity", text: "We build relationships through honesty, accountability and transparency." },
  { icon: "award", title: "Excellence", text: "We are committed to quality in every stage of development." },
  { icon: "users", title: "Collaboration", text: "We believe great achievements come from combining knowledge and perspectives." },
  { icon: "globe", title: "Accessibility", text: "We strive to make useful technology practical and accessible." },
  { icon: "refresh", title: "Continuous Learning", text: "We encourage curiosity, experimentation and improvement." },
];

const name = [
  { part: "SYN", meaning: "Synergy" },
  { part: "TRI", meaning: "Three founding perspectives" },
  { part: "X", meaning: "Exploration & possibility" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Innovation Driven by Engineering."
        text="SYNTRIX (PVT) LTD is a technology and innovation company established with a vision to develop intelligent, practical and accessible technology solutions." />

      {/* Who we are */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Who we are" title="Engineering, electronics and software, brought together." />
          <div className="space-y-5 text-lg leading-relaxed text-body">
            <p>We bring together engineering, electronics, software development and innovative thinking to create products and systems that address real-world challenges.</p>
            <p>Our work spans product development, electronic engineering, IoT, automation and digital technologies.</p>
            <p>We believe meaningful innovation happens when different ideas, disciplines and perspectives come together. At SYNTRIX, we are committed to transforming concepts into solutions that deliver practical value while contributing to technological advancement.</p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="bg-paper py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title="Three Perspectives. One Vision." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>SYNTRIX was founded on a shared belief that innovation should create opportunities and make technology more accessible. Our name reflects the spirit of collaboration and exploration.</p>
              <p>What brings us together is a common ambition: to identify challenges, engineer solutions and create technology that makes a difference.</p>
              <p>We aim to build more than a technology company. We want to create an environment where engineering knowledge, creativity and talent can grow together.</p>
            </div>
          </div>
          <div className="grid gap-px bg-rule">
            {name.map((n) => (
              <div key={n.part} className="flex items-center gap-8 bg-white p-8">
                <span className="w-24 text-5xl font-semibold tracking-tight text-navy">{n.part}</span>
                <span className="h-10 w-px bg-gold" aria-hidden="true" />
                <span className="text-lg text-body">{n.meaning}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Vision & mission */}
      <section className="hero-grid bg-navy py-20 text-white lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Our vision</Eyebrow>
            <p className="mt-6 text-2xl font-medium leading-snug sm:text-3xl">To become a globally recognised technology and innovation company, developing intelligent solutions that improve lives, empower businesses and contribute to a better world.</p>
          </div>
          <div>
            <Eyebrow>Our mission</Eyebrow>
            <p className="mt-6 text-lg text-white/75">To transform ideas into practical and accessible technology through engineering excellence, continuous innovation and collaboration. We aim to:</p>
            <ul className="mt-6 space-y-3">
              {mission.map((m) => (
                <li key={m} className="flex items-start gap-3 text-white/85"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{m}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our core values" title="What guides our work." center />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border border-rule p-8 transition-colors hover:border-gold">
                <Icon name={v.icon} className="h-8 w-8 text-gold" />
                <h3 className="mt-5 text-lg font-semibold text-navy">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/founders" variant="navy">Meet the Founders</Button>
            <Button href="/careers" variant="ghost">Careers at SYNTRIX</Button>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
