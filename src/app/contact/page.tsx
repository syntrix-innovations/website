import type { Metadata } from "next";
import { EnquiryButton } from "@/components/csm-enquiry";
import { Container, Icon, PageHero } from "@/components/ui";
import { CONTACT, TAGLINE, type IconName } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us",
  description: "Contact SYNTRIX for business enquiries, custom engineering, IoT, software and automation projects, partnerships and distribution.",
};

const enquiryTypes: { icon: IconName; title: string; text: string }[] = [
  { icon: "building", title: "Business Enquiries", text: "General business enquiries, product information, partnerships and commercial opportunities." },
  { icon: "wrench", title: "Technical & Project Enquiries", text: "Custom engineering, electronics, IoT, software development and automation projects." },
  { icon: "handshake", title: "Partnerships & Distribution", text: "Interested in collaborating with SYNTRIX or distributing our products? We welcome enquiries from potential partners." },
];

// How an enquiry runs in the NEXP support portal.
const enquirySteps = [
  { title: "Enter your email", text: "Open the secure link we send. No password needed." },
  { title: "Describe your enquiry", text: "Sales, general question, information or support." },
  { title: "Follow our reply", text: "All replies appear in the same conversation." },
];

export default function ContactPage() {
  const details = [
    { icon: "pin" as const, label: "Location", value: CONTACT.location },
    { icon: "mail" as const, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: "phone" as const, label: "Telephone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  ].filter((d) => d.value);

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch with SYNTRIX."
        text="Have a business challenge, an innovative idea or a project that requires engineering expertise? Whether you are interested in our products, exploring a technology partnership or looking to develop a custom solution, our team is ready to start a conversation." />

      <section className="border-b border-rule">
        <Container>
          <div className="grid gap-px bg-rule md:grid-cols-3">
          {enquiryTypes.map((e) => (
            <div key={e.title} className="bg-white p-8">
              <Icon name={e.icon} className="h-8 w-8 text-gold" />
              <h2 className="mt-5 text-lg font-semibold text-navy">{e.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">{e.text}</p>
            </div>
          ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Contact details</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-navy">SYNTRIX (PVT) LTD</h2>
            <dl className="mt-8 space-y-6">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy text-gold"><Icon name={d.icon} className="h-5 w-5" /></span>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.15em] text-body">{d.label}</dt>
                    <dd className="mt-1 font-medium text-navy">{d.href ? <a href={d.href} className="hover:text-gold-dark">{d.value}</a> : d.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-12 border-t border-rule pt-8 text-lg font-medium text-navy">SYNTRIX — {TAGLINE}</p>
          </div>
          <div className="bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl font-semibold text-navy">Send Us an Enquiry</h2>
            <p className="mt-2 text-body">Your enquiry goes straight to our team, with a reference number and one place to follow our reply.</p>
            <ol className="mt-8 space-y-5">
              {enquirySteps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-sm font-semibold text-gold-dark">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-navy">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <EnquiryButton />
          </div>
        </Container>
      </section>
    </>
  );
}
