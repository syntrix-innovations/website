"use client";
// "Inside AquaNex": the real enclosure CAD (public/3d/aquanex/embed.html, three.js in an iframe)
// comes apart as you scroll. Desktop: sticky stage, scroll drives the explode through postMessage.
// Mobile: no sticky, the model loops on its own.
import { useEffect, useRef, useState } from "react";

// Four general points, in step with the four callouts in the 3D view.
const PARTS = [
  { at: 0.15, name: "Solar powered", text: "A built-in solar panel keeps it running all season. No mains power, no battery swaps." },
  { at: 0.35, name: "Sealed against water and dust", text: "An IP68 enclosure with a silicone seal, made to stand in flooded fields." },
  { at: 0.55, name: "Smart, connected node", text: "Measures water level and reports over LoRa and GSM, with GPS for every field." },
  { at: 0.72, name: "Quick to install", text: "Mounts on a standard ½″ pole in minutes, with the wiring kept safely inside." },
];
const SPECS = ["IP68 rated", "Solar + battery", "LoRa long range", "GSM + GPS"];
const SRC = "/3d/aquanex/embed.html";

// Keep the model's theme in step with the site toggle.
function useThemeSync(frame: React.RefObject<HTMLIFrameElement | null>, ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const mo = new MutationObserver(() =>
      frame.current?.contentWindow?.postMessage({ aquanex: "theme", v: document.documentElement.dataset.theme }, location.origin));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [frame, ready]);
}

// Fade the frame in only when the 3D page reports its first complete frame ({ aquanex: "ready" }),
// not on the iframe load event, which fires before the model and its textures are built.
function useFrameReady(frame: React.RefObject<HTMLIFrameElement | null>) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const onMsg = (e: MessageEvent) => { if (e.source === frame.current?.contentWindow && e.data?.aquanex === "ready") setReady(true); };
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, [frame]);
  // ponytail: fallback if the message never arrives (old cached embed): show it after 6 s anyway
  const onLoad = () => setTimeout(() => setReady(true), 6000);
  return [ready, onLoad] as const;
}

// Hero: the node turns slowly and loops assemble → explode → assemble; the camera backs off as it opens. Fills its (positioned) parent.
export function AquaNexSpin() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, onLoad] = useFrameReady(frame);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the theme is only known in the browser
  useEffect(() => setSrc(`${SRC}?zoom=0&tilt=0&fit=0.6&dolly=1.9&floor=0&theme=${document.documentElement.dataset.theme ?? "light"}`), []);
  useThemeSync(frame, ready);
  return (
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
      {!ready && <span className="absolute inset-0 m-auto h-2 w-2 animate-pulse rounded-full bg-brand" aria-hidden="true" />}
      {src && (
        <iframe ref={frame} src={src} title="AquaNex field unit, rotating exploded 3D view" onLoad={onLoad}
          className={`h-full w-full border-0 transition-opacity duration-700 max-lg:pointer-events-none ${ready ? "opacity-100" : "opacity-0"}`} />
      )}
    </div>
  );
}

export function AquaNexExplode() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, onLoad] = useFrameReady(frame);
  const [p, setP] = useState(0);
  const [scrub, setScrub] = useState(false);

  // Load the 3D page only when the section gets near, with the site's current theme.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const desk = matchMedia("(min-width: 1024px)").matches;
      const theme = document.documentElement.dataset.theme ?? "light";
      setScrub(desk);
      setSrc(`${SRC}?labels=4&zoom=0&tilt=0&fit=1&floor=0&theme=${theme}${desk ? "&play=0&rotate=0&p=0" : ""}`);
      io.disconnect();
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const post = (msg: object) => frame.current?.contentWindow?.postMessage(msg, location.origin);

  useThemeSync(frame, ready);

  // Scroll → explode amount (desktop). Hold assembled for the first 10%, exploded for the last 20%.
  useEffect(() => {
    if (!scrub) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const run = r.height - innerHeight;
      const t = Math.min(1, Math.max(0, -r.top / run));
      const next = Math.min(1, Math.max(0, (t - 0.1) / 0.7));
      setP(next);
      post({ aquanex: "set", p: next });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    // The 3D page registers its listener after its modules load; repeat once it's up.
    const late = ready ? setTimeout(update, 800) : undefined;
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); clearTimeout(late); };
  }, [scrub, ready]);

  return (
    <section ref={section} id="inside" aria-labelledby="inside-title"
      className="relative bg-gradient-to-b from-white via-mist to-white lg:h-[300vh] dark:from-transparent dark:via-white/[0.03] dark:to-transparent">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:sticky lg:top-32 lg:h-[calc(100vh-8rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10 lg:py-6 lg:px-8">
        {/* Story */}
        <div className="lg:py-4">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-dark">Inside AquaNex</p>
          <h2 id="inside-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:[@media(max-height:820px)]:text-3xl">Engineered for the field, down to the last seal.</h2>
          <p className="mt-4 text-lg text-muted lg:[@media(max-height:820px)]:text-base">
            Every field unit is designed, built and tested by SYNTRIX. {scrub ? "Scroll to take one apart." : "Here's what's inside."}
          </p>

          <ol className="mt-6 space-y-1 lg:mt-8">
            {PARTS.map((part, i) => {
              const on = !scrub || p >= part.at;
              const current = scrub && on && (PARTS[i + 1]?.at ?? 2) > p;
              return (
                <li key={part.name}
                  className={`flex gap-4 rounded-2xl px-3 py-2.5 transition-all duration-500 ${on ? "opacity-100" : "opacity-35"} ${current ? "bg-white shadow-sm ring-1 ring-line dark:bg-white/5" : ""}`}>
                  <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors duration-500 ${on ? "bg-brand text-white" : "bg-line text-muted"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{part.name}</p>
                    <p className={`text-sm text-muted ${current ? "" : "lg:[@media(max-height:720px)]:hidden"}`}>{part.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <ul className="mt-6 flex flex-wrap gap-2 lg:[@media(max-height:820px)]:hidden">
            {SPECS.map((s) => (
              <li key={s} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink dark:bg-white/5">{s}</li>
            ))}
          </ul>
        </div>

        {/* 3D stage */}
        <div className="relative h-[26rem] sm:h-[34rem] lg:h-full">
          <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_45%,var(--color-mint),transparent)]" aria-hidden="true" />
          {!ready && (
            <div className="absolute inset-0 grid place-items-center text-sm text-muted">
              <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-brand" />Loading 3D model…</span>
            </div>
          )}
          {src && (
            <iframe ref={frame} src={src} title="AquaNex field unit, exploded 3D view" onLoad={onLoad}
              className={`relative h-full w-full border-0 transition-opacity duration-700 [mask-image:linear-gradient(to_bottom,black_85%,transparent)] max-lg:pointer-events-none ${ready ? "opacity-100" : "opacity-0"}`} />
          )}

          {scrub && (
            <div className="absolute right-0 top-1/2 hidden h-40 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-line lg:block" aria-hidden="true">
              <div className="w-full rounded-full bg-brand" style={{ height: `${p * 100}%` }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
