"use client";

// Enquiries go straight into NEXP: the floating "Contact Us" button on every page opens the support portal in a
// message box above it (the portal page is mounted by the portal's own embed.js). Other buttons, like the one on
// /contact, just open that same box. No portal configured = email.
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/site";

const CSM_PORTAL = (process.env.NEXT_PUBLIC_CSM_PORTAL || "").replace(/\/$/, "");
const OPEN_EVENT = "syntrix:open-enquiry";

declare global {
  interface Window { NexpEmbed?: { connect(): { redeemLink(token: string): Promise<unknown> } } }
}

function loadSdk(): Promise<void> {
  if (window.NexpEmbed) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `${CSM_PORTAL}/embed.js`;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("unavailable"));
    document.head.appendChild(s);
  });
}

// Hint bubble messages: page-specific first, otherwise one of the general ones at random.
type Hint = { title: string; text: string };
const HINTS_BY_PAGE: [string, Hint][] = [
  ["/products/aquanex", { title: "Interested in AquaNex?", text: "Ask us about water monitoring for your fields." }],
  ["/products/grownex", { title: "Interested in GrowNex?", text: "Ask us about automating your greenhouse." }],
  ["/products", { title: "Looking for the right product?", text: "Tell us your needs and we’ll guide you." }],
  ["/solutions", { title: "Need engineering support?", text: "Tell us what you are building." }],
  ["/industries", { title: "Working in this industry?", text: "Ask how our technology can help you." }],
  ["/careers", { title: "Interested in joining SYNTRIX?", text: "Send us a message about opportunities." }],
];
const HINTS: Hint[] = [
  { title: "Have a project in mind?", text: "Tell us about it and our team will reply." },
  { title: "Need a custom IoT solution?", text: "Send us your requirements." },
  { title: "Questions about our products?", text: "Send us a message. We’re here to help." },
  { title: "Looking for a technology partner?", text: "Start a conversation with our team." },
];
const hintFor = (path: string) =>
  HINTS_BY_PAGE.find(([p]) => path === p || path.startsWith(`${p}/`))?.[1] ?? HINTS[Math.floor(Math.random() * HINTS.length)];

const mailIcon = <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></svg>;

/** A button that opens the enquiry message box (e.g. on the Contact page). */
export function EnquiryButton() {
  const button = "mt-8 inline-flex items-center gap-2 bg-gold px-8 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors hover:bg-gold-light";
  if (!CSM_PORTAL) return CONTACT.email ? <a href={`mailto:${CONTACT.email}`} className={button}>Email Your Enquiry</a> : null;
  return (
    <>
      <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={button}>Send an Enquiry</button>
      <p className="mt-4 text-xs text-body">Powered by <span className="font-semibold">NEXP</span></p>
    </>
  );
}

/** The floating "Contact Us" button and its message box, once per page (in the root layout). */
export function CsmEnquiry() {
  const dialog = useRef<HTMLDialogElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [hint, setHint] = useState<Hint | null>(null);
  const pathname = usePathname();

  async function show() {
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.show(); // non-modal: the page stays usable
    setShown(true);
    setHint(null);
    try { sessionStorage.setItem("syntrix.hints", JSON.stringify(["opened"])); } catch {}
    setMounted(true); // the portal frame loads on first open and then stays
  }

  // A short note beside the button, a pop sound and a pulse, then it fades away. Once per page, at most 3 times a
  // visit, and never again after the visitor opens the box. The page is marked seen when the note shows (not when
  // the effect starts), so React's double effect run in development can't skip it. Browsers block sound until the
  // visitor clicks or taps the site; then the pop plays on that first click or tap, if the note is still up.
  useEffect(() => {
    let seen: string[] = [];
    try { seen = JSON.parse(sessionStorage.getItem("syntrix.hints") || "[]"); } catch {}
    if (seen.includes(pathname) || seen.length >= 3 || seen.includes("opened")) return;
    let visible = false;
    const pop = new Audio("/sounds/message-pop.mp3");
    pop.volume = 0.5;
    const retry = () => { if (visible) pop.play().catch(() => {}); };
    const on = setTimeout(() => {
      try { sessionStorage.setItem("syntrix.hints", JSON.stringify([...seen, pathname])); } catch {}
      visible = true;
      setHint(hintFor(pathname));
      pop.play().catch(() => {
        addEventListener("pointerdown", retry, { once: true });
        addEventListener("keydown", retry, { once: true });
      });
    }, 1500);
    const off = setTimeout(() => { visible = false; setHint(null); }, 9000);
    return () => {
      clearTimeout(on); clearTimeout(off); setHint(null);
      removeEventListener("pointerdown", retry); removeEventListener("keydown", retry);
    };
  }, [pathname]);

  // Click or tap outside the box hides it (the floating button handles its own toggle; clicks inside the portal
  // frame never reach this page).
  useEffect(() => {
    if (!shown) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (dialog.current?.contains(t) || fabRef.current?.contains(t)) return;
      dialog.current?.close();
    };
    addEventListener("pointerdown", onDown);
    return () => removeEventListener("pointerdown", onDown);
  }, [shown]);

  // Arrived from the emailed sign-in link (/contact/confirm → /contact?token=…): redeem it, then open the box.
  useEffect(() => {
    const url = new URL(location.href);
    const token = url.searchParams.get("token");
    if (!token || !CSM_PORTAL) return;
    url.searchParams.delete("token");
    history.replaceState(null, "", url); // the token is single-use; keep it out of history and shared links
    loadSdk()
      .then(() => window.NexpEmbed?.connect().redeemLink(token))
      .catch(() => {}) // expired or used: the portal just asks them to sign in again
      .finally(() => { void show(); });
  }, []);

  useEffect(() => {
    const onOpen = () => { void show(); };
    addEventListener(OPEN_EVENT, onOpen);
    return () => removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Round icon-only button; the message box sits above it with a pointer down to it, like a speech bubble.
  const fab = "fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  const highlight = !!hint && !shown;
  const bubble = highlight && hint && (
    <>
      {/* Bubble left of the button, centred on it (button: bottom 1.25rem, 3.5rem tall), pointer on its right edge */}
      <button type="button" onClick={() => { setHint(null); if (CSM_PORTAL) void show(); else location.href = `mailto:${CONTACT.email}`; }}
        className="enquiry-hint fixed bottom-[calc(1.25rem+1.75rem)] right-[5.75rem] z-50 w-[min(16rem,calc(100vw-7.5rem))] translate-y-1/2 rounded-xl border border-rule bg-white px-4 py-3 text-left shadow-xl">
        <span className="block text-sm font-semibold leading-snug text-navy">{hint.title}</span>
        <span className="mt-0.5 block text-xs leading-snug text-body">{hint.text}</span>
        <span aria-hidden="true" className="absolute -right-[7px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-r border-t border-rule bg-white" />
      </button>
      <span aria-hidden="true" className="fixed bottom-5 right-5 z-40 h-14 w-14 animate-ping rounded-full bg-gold/60 motion-reduce:hidden" />
    </>
  );

  if (!CSM_PORTAL) {
    if (!CONTACT.email) return null;
    return <>{bubble}<a href={`mailto:${CONTACT.email}`} aria-label="Contact Us" title="Contact Us" className={`${fab} ${highlight ? "ring-4 ring-gold/40" : ""}`}>{mailIcon}</a></>;
  }

  return (
    <>
      {bubble}
      <button ref={fabRef} type="button" onClick={() => { setHint(null); return shown ? dialog.current?.close() : show(); }} aria-expanded={shown}
        aria-label={shown ? "Close" : "Contact Us"} title={shown ? "Close" : "Contact Us"} className={`${fab} ${highlight ? "ring-4 ring-gold/40" : ""} ${shown ? "max-sm:hidden" : ""}`}>
        {shown ? <span className="text-3xl leading-none" aria-hidden="true">×</span> : mailIcon}
      </button>
      {shown && <span aria-hidden="true" className="fixed bottom-[5.5rem] right-[2.5rem] z-[51] h-4 w-4 rotate-45 border-b border-r border-black/10 bg-[#f6f5f2] max-sm:hidden" />}

      {/* Message box above the button. Width: a minimum, then drag the corner handle to widen (resize-x). It is
          pinned to the right, so dir="rtl" puts the handle bottom-left where it can grow; children go back to ltr. */}
      <dialog ref={dialog} aria-label="Contact SYNTRIX" onClose={() => setShown(false)} dir="rtl"
        className="fixed z-50 m-0 flex-col overflow-hidden bg-[#f6f5f2] p-0 open:flex max-sm:inset-0 max-sm:h-dvh max-sm:max-h-none max-sm:w-screen max-sm:max-w-none sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[min(38rem,calc(100dvh-8rem))] sm:w-[24rem] lg:w-[50rem] sm:min-w-[20rem] sm:max-w-[calc(100vw-2.5rem)] sm:resize-x sm:rounded-2xl sm:border sm:border-rule sm:shadow-2xl">
        <div dir="ltr" className="flex shrink-0 items-center justify-between gap-3 border-b border-rule bg-navy px-5 py-3 text-white max-sm:pt-[max(0.75rem,env(safe-area-inset-top))]">
          <div>
            <p className="text-sm font-semibold text-white">Contact SYNTRIX</p>
            <p className="text-xs text-white/70">Send us an enquiry and follow our reply here.</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-3xl leading-none text-white/80 hover:bg-white/10 hover:text-white">×</button>
        </div>
        {/* The portal in its panel mode (&panel=1): it fills the box, scrolls its own content and keeps the
            "Signed in as … · Sign out" line at its bottom. Background = the portal page colour, light in both themes. */}
        <div dir="ltr" className="relative min-h-0 flex-1 bg-[#f6f5f2]">
          {!loaded && (
            <div className="absolute inset-0 z-10 flex flex-col gap-4 bg-[#f6f5f2] p-6" role="status" aria-label="Loading">
              <div className="h-6 w-28 animate-pulse rounded-md bg-black/10" />
              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded bg-black/10" />
                <div className="h-3 w-4/5 animate-pulse rounded bg-black/10" />
              </div>
              <div className="mt-2 h-3 w-16 animate-pulse rounded bg-black/10" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-black/10" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-gold/30" />
              <p className="mt-auto flex items-center justify-center gap-2 text-xs text-[#6b6b6b]">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-gold border-t-transparent" aria-hidden="true" />
                Connecting to our support portal…
              </p>
            </div>
          )}
          {mounted && (
            <iframe src={`${CSM_PORTAL}?embed=1&panel=1`} title="SYNTRIX enquiries" allow="clipboard-write" onLoad={() => setLoaded(true)}
              className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`} />
          )}
        </div>
        <a dir="ltr" href="https://nexp.dev" target="_blank" rel="noopener noreferrer"
          className="shrink-0 border-t border-black/10 bg-[#f6f5f2] py-1.5 text-center text-[11px] text-[#6b6b6b] hover:text-black">
          Powered by <span className="font-semibold">NEXP</span>
        </a>
      </dialog>
    </>
  );
}
