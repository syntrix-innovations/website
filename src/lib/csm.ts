"use client";

// Enquiries go to nexp CSM through the CSM portal's JS SDK (nexp-v2 docs/public-portal.md, docs/support-portal.md):
// the visitor signs in through the portal's pop-up, then the enquiry is filed as a CSM case.
// Unset NEXT_PUBLIC_CSM_PORTAL = the form falls back to email.

export const CSM_PORTAL = (process.env.NEXT_PUBLIC_CSM_PORTAL || "").replace(/\/$/, "");

export interface NexpUser { name?: string; email?: string }
interface NexpConnection {
  ready: Promise<{ user: NexpUser | null; signin: boolean; link?: boolean; functions: string[] }>;
  call<T = unknown>(fn: string, params?: Record<string, unknown>): Promise<T>;
  user: NexpUser | null;
  signIn(): Promise<NexpUser | null>;
  requestLink(email: string): Promise<void>;
  redeemLink(token: string): Promise<NexpUser | null>;
}
declare global { interface Window { NexpEmbed?: { connect(): NexpConnection } } }

let loading: Promise<NexpConnection> | null = null;

/** One SDK connection per page load. */
export function csm(): Promise<NexpConnection> {
  if (loading) return loading;
  loading = new Promise<NonNullable<Window["NexpEmbed"]>>((resolve, reject) => {
    if (window.NexpEmbed) return resolve(window.NexpEmbed);
    const s = document.createElement("script");
    s.src = `${CSM_PORTAL}/embed.js`;
    s.async = true;
    s.onload = () => (window.NexpEmbed ? resolve(window.NexpEmbed) : reject(new Error("unavailable")));
    s.onerror = () => reject(new Error("unavailable"));
    document.head.appendChild(s);
  }).then(async (sdk) => {
    const c = sdk.connect();
    await c.ready;
    return c;
  });
  loading.catch(() => { loading = null; });
  return loading;
}

export type Enquiry = {
  name: string; company: string; email: string; phone: string; interest: string; subject: string; message: string;
};

// CSM request types: Support, General question, Sales, Information.
export function categoryFor(interest: string) {
  if (interest === "Careers" || interest === "Other") return "General question";
  return "Sales";
}

/** Files the enquiry as a CSM case for the signed-in visitor; returns the case number. */
export async function fileEnquiry(e: Enquiry): Promise<string> {
  const c = await csm();
  const details = [
    `Name: ${e.name}`,
    e.company && `Company / Organisation: ${e.company}`,
    `Email: ${e.email}`,
    e.phone && `Contact number: ${e.phone}`,
    `Area of interest: ${e.interest}`,
  ].filter(Boolean).join("\n");
  const description = `${details}\n\n${e.message}`;
  const r = await c.call<{ number?: string }>("app_csm.csm_portal_request", {
    p_category: categoryFor(e.interest),
    p_account: null,
    p_title: `[${e.interest}] ${e.subject}`,
    p_description: description,
    p_product: null,
    p_urgency: null,
  });
  return r?.number ?? "";
}

// The enquiry waits here while the visitor opens the emailed link (often in a new tab).
const KEY = "syntrix.pendingEnquiry";
export const pending = {
  save(e: Enquiry) { try { localStorage.setItem(KEY, JSON.stringify(e)); } catch {} },
  load(): Enquiry | null { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } },
  clear() { try { localStorage.removeItem(KEY); } catch {} },
};
