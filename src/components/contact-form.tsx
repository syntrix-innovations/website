"use client";

import { useState } from "react";
import { CSM_PORTAL, csm, fileEnquiry, pending, type Enquiry } from "@/lib/csm";
import { CONTACT, interestAreas } from "@/lib/site";

const field = "mt-2 w-full border border-rule bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/20";
const label = "block text-sm font-medium text-navy";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "check-email"; email: string }
  | { kind: "done"; number: string }
  | { kind: "error" };

function mailto(e: Enquiry) {
  const body = [
    `Name: ${e.name}`, `Company / Organisation: ${e.company}`, `Email: ${e.email}`,
    `Contact number: ${e.phone}`, `Area of interest: ${e.interest}`, "", e.message,
  ].join("\n");
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`[${e.interest}] ${e.subject}`)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const d = new FormData(ev.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const e: Enquiry = {
      name: get("name"), company: get("company"), email: get("email"), phone: get("phone"),
      interest: get("interest"), subject: get("subject"), message: get("message"),
    };

    if (!CSM_PORTAL) return mailto(e);

    setState({ kind: "sending" });
    try {
      const c = await csm();
      const { user } = await c.ready;
      // Already verified as this email in this browser: file it straight away.
      if (user?.email && user.email.toLowerCase() === e.email.toLowerCase()) {
        setState({ kind: "done", number: await fileEnquiry(e) });
        return;
      }
      pending.save(e);
      await c.requestLink(e.email);
      setState({ kind: "check-email", email: e.email });
    } catch {
      setState({ kind: "error" });
    }
  }

  if (state.kind === "check-email") {
    return (
      <div className="mt-8 border-l-2 border-gold bg-paper p-6" role="status">
        <p className="text-lg font-semibold text-navy">Check your inbox to confirm your enquiry</p>
        <p className="mt-2 text-body">
          We’ve sent a confirmation link to <strong className="text-navy">{state.email}</strong>. Open it in this browser and
          your enquiry will be sent to our team. The link is valid for 15 minutes.
        </p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-4 text-sm font-semibold text-navy underline decoration-gold underline-offset-4">
          Use a different email
        </button>
      </div>
    );
  }

  if (state.kind === "done") {
    return (
      <div className="mt-8 border-l-2 border-gold bg-paper p-6" role="status">
        <p className="text-lg font-semibold text-navy">Thank you. Your enquiry has been received.</p>
        <p className="mt-2 text-body">{state.number ? <>Your reference is <strong className="text-navy">{state.number}</strong>. </> : null}Our team will be in touch soon.</p>
      </div>
    );
  }

  const busy = state.kind === "sending";
  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Full Name *</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="company" className={label}>Company / Organisation</label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email Address *</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Contact Number</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="interest" className={label}>Area of Interest *</label>
        <select id="interest" name="interest" required defaultValue="" className={field}>
          <option value="" disabled>Select an area</option>
          {interestAreas.map((a) => <option key={a}>{a}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="subject" className={label}>Subject *</label>
        <input id="subject" name="subject" required maxLength={180} className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Message *</label>
        <textarea id="message" name="message" required rows={6} className={field} />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={busy} className="bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-navy-700 disabled:opacity-60">
          {busy ? "Sending…" : "Send Enquiry"}
        </button>
        {state.kind === "error" && (
          <p className="text-sm text-red-700" role="alert">
            We couldn’t send your enquiry right now. Please try again{CONTACT.email ? <> or email <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></> : null}.
          </p>
        )}
        {CSM_PORTAL && state.kind !== "error" && (
          <p className="text-xs text-body">We’ll email you a link to confirm your address before your enquiry is sent.</p>
        )}
      </div>
    </form>
  );
}
