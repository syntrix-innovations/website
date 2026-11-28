import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & Conditions", robots: { index: false } };

// TODO: replace with the final, approved Terms & Conditions text before launch.
export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <Container className="max-w-3xl py-20">
        <p className="text-lg text-body">The full Terms & Conditions for SYNTRIX (PVT) LTD is being finalised and will be published here before launch.</p>
      </Container>
    </>
  );
}
