"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui";
import type { IconName } from "@/lib/site";

export type GrowModule = { id: string; name: string; icon: IconName; text: string; items: string[]; required?: boolean };

const packages: { name: string; ids: string[]; text: string }[] = [
  { name: "Starter", ids: ["core", "climate"], text: "Climate control for one greenhouse" },
  { name: "Grower", ids: ["core", "climate", "mist", "irrigate"], text: "Climate, misting and irrigation" },
  { name: "Complete", ids: ["core", "climate", "mist", "irrigate", "feed"], text: "Everything, including nutrients" },
];

export function ModulePicker({ modules }: { modules: GrowModule[] }) {
  const [picked, setPicked] = useState<string[]>(packages[1].ids);
  const toggle = (m: GrowModule) => {
    if (m.required) return;
    setPicked((p) => (p.includes(m.id) ? p.filter((x) => x !== m.id) : [...p, m.id]));
  };
  const chosen = modules.filter((m) => picked.includes(m.id));
  const match = packages.find((p) => p.ids.length === picked.length && p.ids.every((id) => picked.includes(id)));

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Packages">
          {packages.map((p) => (
            <button key={p.name} type="button" onClick={() => setPicked(p.ids)} aria-pressed={match === p}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${match === p ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"}`}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {modules.map((m) => {
            const on = picked.includes(m.id);
            return (
              <button key={m.id} type="button" onClick={() => toggle(m)} aria-pressed={on} disabled={m.required}
                className={`group flex gap-4 rounded-2xl border-2 p-5 text-left transition ${on ? "border-brand bg-white shadow-lg shadow-brand/10" : "border-line bg-white/60 opacity-80 hover:border-brand/50 hover:opacity-100"} ${m.required ? "cursor-default sm:col-span-2" : ""}`}>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-brand text-white" : "bg-mint text-brand-dark"}`}>
                  <Icon name={m.icon} className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-bold text-ink">{m.name}</span>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`} aria-hidden="true">
                      {on && <Icon name="check" className="h-3 w-3" />}
                    </span>
                  </span>
                  {m.required && <span className="mt-0.5 block text-xs font-semibold uppercase tracking-wider text-brand-dark">Always included</span>}
                  <span className="mt-1 block text-sm text-muted">{m.text}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <aside className="h-fit rounded-2xl bg-brand-deepest p-7 text-white lg:sticky lg:top-36" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-lime">Your GrowNex setup</p>
        <p className="mt-2 text-2xl font-bold">{match ? `${match.name} package` : "Custom setup"}</p>
        <p className="mt-1 text-sm text-white/70">{match ? match.text : `${chosen.length} modules selected`}</p>
        <ul className="mt-6 space-y-4">
          {chosen.map((m) => (
            <li key={m.id}>
              <p className="flex items-center gap-2 font-semibold"><Icon name={m.icon} className="h-4 w-4 text-lime" />{m.name}</p>
              <p className="mt-1 pl-6 text-sm text-white/70">{m.items.join(" · ")}</p>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="mt-7 flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-brand-deepest transition-colors hover:bg-white">
          Request a quote <Icon name="arrow" className="h-4 w-4" />
        </Link>
        <p className="mt-3 text-center text-xs text-white/55">Modules can be added later as you grow.</p>
      </aside>
    </div>
  );
}
