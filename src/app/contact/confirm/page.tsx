import type { Metadata } from "next";
import { redirect } from "next/navigation";

// The NEXP portal's emailed sign-in link lands here (portal setting signin.link_page). Hand the token to the
// Contact page, which signs the visitor in and opens the enquiry message box.
export const metadata: Metadata = { title: "Signing you in", robots: { index: false } };

export default async function ConfirmPage({ searchParams }: PageProps<"/contact/confirm">) {
  const { token } = await searchParams;
  redirect(typeof token === "string" && token ? `/contact?signin=${encodeURIComponent(token)}` : "/contact");
}
