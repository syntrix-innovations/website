import type { Metadata } from "next";
import Link from "next/link";
import { Container, CtaBand, Icon, PageHero } from "@/components/ui";
import { industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "SYNTRIX technology for agriculture and agritech, industry and manufacturing, infrastructure and utilities, commercial enterprises and environmental monitoring.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries We Serve" title="Technology Across Industries."
        text="We develop adaptable technologies that can be applied across different industries and operational environments." />

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-px border border-rule bg-rule md:grid-cols-2">
            {industries.map((ind, i) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group flex flex-col bg-white p-8 transition-colors hover:bg-paper lg:p-12">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center bg-navy text-gold"><Icon name={ind.icon} className="h-7 w-7" /></span>
                  <span className="text-sm font-semibold text-navy/25">0{i + 1}</span>
                </div>
                <h2 className="mt-8 text-2xl font-semibold text-navy group-hover:text-gold-dark">{ind.title}</h2>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-body">{ind.text}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Don’t See Your Industry?" text="Our capabilities in electronics, IoT, software and automation adapt to new environments. Tell us about your operation." label="Start a Conversation" />
    </>
  );
}
