import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", robots: { index: false } };

// TODO: replace with the final, approved Privacy Policy text before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <Container className="max-w-3xl py-20">
        <p className="text-lg text-body">The full Privacy Policy for SYNTRIX (PVT) LTD is being finalised and will be published here before launch.</p>
      </Container>
    </>
  );
}
