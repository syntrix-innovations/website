import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CtaBand, Eyebrow, Icon, PageHero } from "@/components/ui";
import { capabilities, industries, products } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) return {};
  return { title: `${ind.title} Technology Solutions`, description: ind.text, alternates: { canonical: `/industries/${slug}` } };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const solutions = ind.solutions.map((s) => capabilities.find((c) => c.slug === s)!);
  const product = products.find((p) => p.slug === ind.product);
  const others = industries.filter((i) => i.slug !== slug);

  return (
    <>
      <PageHero eyebrow="Industries We Serve" title={ind.title} text={ind.text}>
        <nav className="mt-8 flex items-center gap-2 text-sm text-white/50" aria-label="Breadcrumb">
          <Link href="/industries" className="hover:text-gold">Industries</Link><span>/</span><span className="text-white/80">{ind.title}</span>
        </nav>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="flex h-16 w-16 items-center justify-center bg-navy text-gold"><Icon name={ind.icon} className="h-8 w-8" /></span>
            <p className="mt-8 text-2xl font-medium leading-snug text-navy sm:text-3xl">{ind.intro}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">How we help</p>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {ind.help.map((h) => (
                <li key={h} className="flex items-start gap-3 py-4 text-lg text-navy"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold" />{h}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <Container className={`grid gap-12 ${product ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
          <div>
            <Eyebrow>Relevant solutions</Eyebrow>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s) => (
                <Link key={s.slug} href={`/solutions/${s.slug}`} className="group flex flex-col bg-white p-6 transition-colors hover:bg-navy">
                  <Icon name={s.icon} className="h-8 w-8 text-gold" />
                  <span className="mt-5 font-semibold text-navy group-hover:text-white">{s.title}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-body group-hover:text-gold">Learn more <Icon name="arrow" className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
          {product && (
            <div>
              <Eyebrow>Featured product</Eyebrow>
              <Link href={product.href} className="group mt-6 block border-t-2 border-gold bg-navy p-8 text-white">
                <p className="text-2xl font-semibold">{product.name}</p>
                <p className="mt-1 text-gold">{product.tagline}</p>
                <p className="mt-4 text-sm text-white/65">{product.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-gold">Explore {product.name} <Icon name="arrow" className="h-4 w-4" /></span>
              </Link>
            </div>
          )}
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container>
          <Eyebrow>Other industries</Eyebrow>
          <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/industries/${o.slug}`} className="group bg-white p-6 transition-colors hover:bg-paper">
                <Icon name={o.icon} className="h-7 w-7 text-gold" />
                <p className="mt-4 text-sm font-semibold text-navy group-hover:text-gold-dark">{o.title}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={`Technology for ${ind.title}`} text="Tell us about your operation and the challenge you want to solve. We’ll suggest a practical place to start." label="Start a Conversation" />
    </>
  );
}
