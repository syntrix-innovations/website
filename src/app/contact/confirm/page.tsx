import type { Metadata } from "next";
import { ConfirmEnquiry } from "@/components/confirm-enquiry";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Confirm Your Enquiry", robots: { index: false } };

// The CSM portal's emailed sign-in link lands here (portal setting: theme.signin.link_page).
export default function ConfirmPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Confirming your enquiry" />
      <section className="bg-paper py-20">
        <Container className="max-w-2xl">
          <ConfirmEnquiry />
        </Container>
      </section>
    </>
  );
}
