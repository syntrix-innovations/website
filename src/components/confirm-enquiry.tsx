"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { csm, fileEnquiry, pending } from "@/lib/csm";

type State = { kind: "working" } | { kind: "done"; number: string } | { kind: "no-enquiry" } | { kind: "error" };

// The emailed token is single-use: run once per page load, even if the effect runs twice (React dev mode).
let run: Promise<State> | null = null;
function confirmOnce(): Promise<State> {
  run ??= (async (): Promise<State> => {
    // Read from the URL here, not useSearchParams, so the page stays fully static.
    const token = new URLSearchParams(window.location.search).get("token") ?? "";
    try {
      if (!token) return { kind: "error" };
      const c = await csm();
      await c.redeemLink(token);
      const e = pending.load();
      if (!e) return { kind: "no-enquiry" };
      const number = await fileEnquiry(e);
      pending.clear();
      return { kind: "done", number };
    } catch {
      return { kind: "error" };
    }
  })();
  return run;
}

export function ConfirmEnquiry() {
  const [state, setState] = useState<State>({ kind: "working" });

  useEffect(() => {
    let cancelled = false;
    confirmOnce().then((r) => { if (!cancelled) setState(r); });
    return () => { cancelled = true; };
  }, []);

  const box = "border-l-2 border-gold bg-white p-8";
  if (state.kind === "working") {
    return <div className={box} role="status"><p className="text-lg text-navy">Verifying your email and sending your enquiry…</p></div>;
  }
  if (state.kind === "done") {
    return (
      <div className={box} role="status">
        <p className="text-2xl font-semibold text-navy">Thank you. Your enquiry has been received.</p>
        <p className="mt-3 text-body">{state.number ? <>Your reference is <strong className="text-navy">{state.number}</strong>. </> : null}Our team will be in touch soon.</p>
        <Link href="/" className="mt-6 inline-block font-semibold text-navy underline decoration-gold underline-offset-4">Back to home</Link>
      </div>
    );
  }
  return (
    <div className={box} role="alert">
      <p className="text-xl font-semibold text-navy">
        {state.kind === "no-enquiry" ? "Your email is confirmed" : "This link didn’t work"}
      </p>
      <p className="mt-3 text-body">
        {state.kind === "no-enquiry"
          ? "We couldn’t find your enquiry in this browser. Please open the link in the browser where you filled in the form, or send the form again."
          : "The link may have expired or already been used. Please send the form again and we’ll email you a new link."}
      </p>
      <Link href="/contact" className="mt-6 inline-block bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-700">Back to the contact form</Link>
    </div>
  );
}
