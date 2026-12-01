import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CtaBand, Eyebrow, Icon, PageHero } from "@/components/ui";
import { capabilities, industries, products } from "@/lib/site";

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = capabilities.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.seoTitle} | Sri Lanka`, description: `${c.intro} ${c.short}`, alternates: { canonical: `/solutions/${slug}` } };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const index = capabilities.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const c = capabilities[index];

  const relatedIndustries = industries.filter((i) => i.solutions.includes(slug));
  const relatedProducts = products.filter((p) => relatedIndustries.some((i) => i.product === p.slug));
  const others = capabilities.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero eyebrow={`Solution 0${index + 1}`} title={c.title} text={c.short}>
        <nav className="mt-8 flex items-center gap-2 text-sm text-white/50" aria-label="Breadcrumb">
          <Link href="/solutions" className="hover:text-gold">Solutions</Link><span>/</span><span className="text-white/80">{c.title}</span>
        </nav>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="flex h-16 w-16 items-center justify-center bg-navy text-gold"><Icon name={c.icon} className="h-8 w-8" /></span>
            <h2 className="mt-8 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{c.intro}</h2>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">{c.listLabel}</p>
            <ul className="mt-6 grid gap-px border border-rule bg-rule sm:grid-cols-2">
              {c.items.map((item) => (
                <li key={item} className="flex items-start gap-3 bg-white p-5 text-navy"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{item}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {(relatedIndustries.length > 0 || relatedProducts.length > 0) && (
        <section className="bg-paper py-20 lg:py-24">
          <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            {relatedIndustries.length > 0 && (
              <div>
                <Eyebrow>Applied in</Eyebrow>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {relatedIndustries.map((i) => (
                    <Link key={i.slug} href={`/industries/${i.slug}`} className="group flex items-center gap-4 bg-white p-5 transition-colors hover:bg-navy">
                      <Icon name={i.icon} className="h-7 w-7 shrink-0 text-gold" />
                      <span className="font-semibold text-navy group-hover:text-white">{i.title}</span>
                      <Icon name="arrow" className="ml-auto h-4 w-4 text-navy/30 group-hover:text-gold" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {relatedProducts.length > 0 && (
              <div>
                <Eyebrow>See it in action</Eyebrow>
                {relatedProducts.map((p) => (
                  <Link key={p.slug} href={p.href} className="group mt-6 block border-t-2 border-gold bg-navy p-8 text-white">
                    <p className="text-2xl font-semibold">{p.name}</p>
                    <p className="mt-1 text-gold">{p.tagline}</p>
                    <p className="mt-4 text-sm text-white/65">{p.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-gold">Explore {p.name} <Icon name="arrow" className="h-4 w-4" /></span>
                  </Link>
                ))}
              </div>
            )}
          </Container>
        </section>
      )}

      <section className="py-20 lg:py-24">
        <Container>
          <Eyebrow>Other solutions</Eyebrow>
          <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/solutions/${o.slug}`} className="group bg-white p-6 transition-colors hover:bg-paper">
                <Icon name={o.icon} className="h-7 w-7 text-gold" />
                <p className="mt-4 text-sm font-semibold text-navy group-hover:text-gold-dark">{o.title}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={`Discuss Your ${c.title} Project`} text="Tell us what you want to build or improve. We’ll help you scope it, from feasibility to working solution." label="Discuss Your Project" />
    </>
  );
}
