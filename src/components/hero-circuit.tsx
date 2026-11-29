import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui";
import type { IconName } from "@/lib/site";

// Four disciplines wired into one chip: "connecting minds" as a circuit.
// Traces are SVG paths; pulses ride them with SMIL <animateMotion> (no JS).
// Colours come from utility classes so the same drawing works on white (light) and navy (dark).
const nodes: { slug: string; label: string; icon: IconName; x: number; y: number; path: string; inbound: boolean }[] = [
  { slug: "electronics", label: "Electronics", icon: "chip", x: 20, y: 11, path: "M80 58 V110 H175 V150", inbound: true },
  { slug: "iot", label: "IoT", icon: "signal", x: 80, y: 11, path: "M225 150 V110 H320 V58", inbound: false },
  { slug: "software", label: "Software", icon: "code", x: 20, y: 89, path: "M175 250 V290 H80 V342", inbound: false },
  { slug: "automation", label: "Automation", icon: "cog", x: 80, y: 89, path: "M320 342 V290 H225 V250", inbound: true },
];

// Side traces run out to the building blocks behind each discipline.
const side: { d: string; end: [number, number]; label: string; left: boolean }[] = [
  { d: "M150 180 H118 V158 H74", end: [74, 158], label: "Sensors", left: true },
  { d: "M150 220 H118 V242 H74", end: [74, 242], label: "Firmware", left: true },
  { d: "M250 180 H282 V158 H326", end: [326, 158], label: "Cloud", left: false },
  { d: "M250 220 H282 V242 H326", end: [326, 242], label: "Dashboards", left: false },
];

// Faint background routing with vias, like the inner layer of a board.
const bg = [
  "M20 110 H50 L62 98 H118", "M20 290 H50 L62 302 H118", "M380 110 H350 L338 98 H282", "M380 290 H350 L338 302 H282",
  "M200 20 V70 L188 82 V112", "M200 380 V330 L212 318 V288", "M140 30 V70 H160", "M260 370 V330 H240",
];
const vias: [number, number][] = [[118, 98], [118, 302], [282, 98], [282, 302], [188, 112], [212, 288], [160, 70], [240, 330]];
// Small SMD parts sitting on the traces: [x, y, w, h].
const parts: [number, number, number, number][] = [[128, 176, 10, 6], [128, 238, 10, 6], [262, 176, 10, 6], [262, 238, 10, 6], [96, 106, 6, 10], [298, 284, 6, 10]];

export function HeroCircuit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[31rem]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="chipGlow">
            <stop offset="0%" stopColor="#f9b000" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f9b000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Inner layer */}
        <g className="stroke-navy/10 dark:stroke-white/[0.07]" strokeWidth="1">
          {bg.map((d) => <path key={d} d={d} />)}
        </g>
        {vias.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="fill-white stroke-navy/25 dark:fill-navy dark:stroke-white/25" strokeWidth="1.2" />
        ))}

        <circle cx="200" cy="200" r="125" fill="url(#chipGlow)" className="chip-glow" />
        {/* Orbit rings around the core */}
        <circle cx="200" cy="200" r="82" className="orbit stroke-gold/40" strokeWidth="1" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="96" className="stroke-navy/10 dark:stroke-white/10" strokeWidth="1" />

        {side.map((s, i) => (
          <g key={s.d}>
            <path d={s.d} className="stroke-navy/25 dark:stroke-white/20" strokeWidth="1.5" />
            <circle cx={s.end[0]} cy={s.end[1]} r="3.5" className="fill-navy/40 dark:fill-white/40" />
            <circle r="2.5" className="pulse fill-navy/60 dark:fill-white/70" visibility="hidden">
              <set attributeName="visibility" to="visible" begin={`${2 + i * 0.9}s`} />
              <animateMotion dur="3.2s" begin={`${2 + i * 0.9}s`} repeatCount="indefinite" path={s.d} keyPoints={i % 2 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" />
            </circle>
          </g>
        ))}
        {parts.map(([x, y, w, h]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={w} height={h} rx="1" className="fill-navy-700 dark:fill-[#2a4a85]" />
            <rect x={x} y={y} width={w > h ? 2 : w} height={w > h ? h : 2} className="fill-gold/70" />
            <rect x={w > h ? x + w - 2 : x} y={w > h ? y : y + h - 2} width={w > h ? 2 : w} height={w > h ? h : 2} className="fill-gold/70" />
          </g>
        ))}
        {/* Crystal next to the core */}
        <rect x="104" y="268" width="22" height="10" rx="5" className="fill-white stroke-navy/40 dark:fill-navy-900 dark:stroke-white/40" strokeWidth="1.2" />
        <path d="M126 273 H150 V250" className="stroke-navy/25 dark:stroke-white/20" strokeWidth="1.2" />

        {nodes.map((n, i) => (
          <g key={n.slug}>
            <path d={n.path} className="stroke-gold/35" strokeWidth="1.5" />
            <path d={n.path} stroke="#f9b000" strokeWidth="1.8" className="trace-draw" style={{ animationDelay: `${0.4 + i * 0.15}s` }} pathLength={1} />
            <circle r="3.5" fill="#f9b000" className="pulse" visibility="hidden">
              <set attributeName="visibility" to="visible" begin={`${1.2 + i * 0.7}s`} />
              <animateMotion dur="2.8s" begin={`${1.2 + i * 0.7}s`} repeatCount="indefinite" path={n.path} keyPoints={n.inbound ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" />
            </circle>
            {/* Junction dot where each trace turns toward the core */}
            <circle cx={n.path.includes("H175") ? 175 : 225} cy={n.y < 50 ? 110 : 290} r="3.5" fill="#f9b000" />
          </g>
        ))}

        {/* Chip with pins */}
        {[160, 175, 190, 210, 225, 240].map((p) => (
          <g key={p} className="stroke-navy/40 dark:stroke-white/35" strokeWidth="2">
            <path d={`M${p} 141 V150`} /><path d={`M${p} 250 V259`} />
            <path d={`M141 ${p} H150`} /><path d={`M250 ${p} H259`} />
          </g>
        ))}
        <rect x="150" y="150" width="100" height="100" rx="8" fill="#071634" stroke="#f9b000" strokeWidth="2" />
        <rect x="158" y="158" width="84" height="84" rx="4" stroke="rgb(249 176 0 / 0.3)" />
        <circle cx="166" cy="166" r="2.5" fill="rgb(249 176 0 / 0.6)" />
        <text x="200" y="234" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="7" letterSpacing="2" fontWeight="600">SYNTRIX CORE</text>
      </svg>

      {/* Chip face */}
      <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
        <Image src="/logo/syntrix-symbol-reversed.svg" alt="" width={512} height={512} className="h-12 w-12 sm:h-14 sm:w-14" />
      </div>

      {/* Building blocks at the ends of the side traces */}
      {side.map((s, i) => (
        <span key={s.label}
          className={`rise absolute -translate-y-1/2 whitespace-nowrap rounded-full border border-navy/15 bg-white px-2 py-1 text-[10px] font-medium text-navy-900/80 shadow-sm sm:px-2.5 sm:text-xs dark:border-white/15 dark:bg-navy-900/80 dark:text-white/80 ${s.left ? "-translate-x-full" : ""}`}
          style={{ left: `${((s.left ? s.end[0] - 6 : s.end[0] + 6) / 400) * 100}%`, top: `${(s.end[1] / 400) * 100}%`, animationDelay: `${0.9 + i * 0.1}s` }}>
          {s.label}
        </span>
      ))}

      {/* Discipline nodes */}
      {nodes.map((n, i) => (
        <Link key={n.slug} href={`/solutions/${n.slug}`}
          className="rise group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 border border-navy/15 bg-white px-2.5 py-2 text-xs font-medium text-navy-900 shadow-lg shadow-navy/10 transition-colors hover:border-gold sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-sm dark:border-white/15 dark:bg-navy-900/90 dark:text-white dark:shadow-black/20 dark:backdrop-blur"
          style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${0.5 + i * 0.12}s` }}>
          <Icon name={n.icon} className="h-5 w-5 text-gold-dark dark:text-gold" />
          {n.label}
          <Icon name="arrow" className="h-3.5 w-3.5 -translate-x-1 text-gold-dark opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 dark:text-gold" />
        </Link>
      ))}
    </div>
  );
}
