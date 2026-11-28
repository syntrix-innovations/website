import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui";
import type { IconName } from "@/lib/site";

// Four disciplines wired into one chip: "connecting minds" as a circuit.
// Traces are SVG paths; gold pulses ride them with SMIL <animateMotion> (no JS).
const nodes: { slug: string; label: string; icon: IconName; x: number; y: number; path: string; inbound: boolean }[] = [
  { slug: "electronics", label: "Electronics", icon: "chip", x: 18, y: 13, path: "M72 66 V110 H175 V150", inbound: true },
  { slug: "iot", label: "IoT", icon: "signal", x: 82, y: 13, path: "M225 150 V110 H328 V66", inbound: false },
  { slug: "software", label: "Software", icon: "code", x: 18, y: 87, path: "M175 250 V290 H72 V334", inbound: false },
  { slug: "automation", label: "Automation", icon: "cog", x: 82, y: 87, path: "M328 334 V290 H225 V250", inbound: true },
];

// Decorative side traces with terminal pads.
const side = ["M150 185 H96 V160 H30", "M150 215 H110 V240 H30", "M250 185 H304 V160 H370", "M250 215 H290 V240 H370"];

export function HeroCircuit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="chipGlow">
            <stop offset="0%" stopColor="#f9b000" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f9b000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="120" fill="url(#chipGlow)" className="chip-glow" />

        {side.map((d) => (
          <g key={d}>
            <path d={d} stroke="rgb(255 255 255 / 0.12)" strokeWidth="1.5" />
            <circle cx={d.includes("H30") ? 30 : 370} cy={d.includes("V160") ? 160 : 240} r="3" fill="rgb(255 255 255 / 0.25)" />
          </g>
        ))}

        {nodes.map((n, i) => (
          <g key={n.slug}>
            <path d={n.path} stroke="rgb(249 176 0 / 0.35)" strokeWidth="1.5" />
            <path d={n.path} stroke="#f9b000" strokeWidth="1.5" className="trace-draw" style={{ animationDelay: `${0.4 + i * 0.15}s` }} pathLength={1} />
            <circle r="3.5" fill="#ffc53d" className="pulse" visibility="hidden">
              <set attributeName="visibility" to="visible" begin={`${1.2 + i * 0.7}s`} />
              <animateMotion dur="2.8s" begin={`${1.2 + i * 0.7}s`} repeatCount="indefinite" path={n.path} keyPoints={n.inbound ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" />
            </circle>
          </g>
        ))}

        {side.map((d, i) => (
          <circle key={`p${d}`} r="2.5" fill="rgb(255 255 255 / 0.6)" className="pulse" visibility="hidden">
            <set attributeName="visibility" to="visible" begin={`${2 + i * 0.9}s`} />
            <animateMotion dur="3.6s" begin={`${2 + i * 0.9}s`} repeatCount="indefinite" path={d} keyPoints={i % 2 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" />
          </circle>
        ))}

        {/* Chip with pins */}
        {[160, 180, 200, 220, 240].map((p) => (
          <g key={p} stroke="rgb(255 255 255 / 0.3)" strokeWidth="2">
            <path d={`M${p} 142 V150`} /><path d={`M${p} 250 V258`} />
            <path d={`M142 ${p} H150`} /><path d={`M250 ${p} H258`} />
          </g>
        ))}
        <rect x="150" y="150" width="100" height="100" rx="6" fill="#071634" stroke="#f9b000" strokeWidth="1.5" />
        <rect x="158" y="158" width="84" height="84" rx="3" stroke="rgb(249 176 0 / 0.25)" />
      </svg>

      {/* Chip face */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <Image src="/logo/syntrix-symbol-reversed.svg" alt="" width={512} height={512} className="h-14 w-14" />
      </div>

      {/* Discipline nodes */}
      {nodes.map((n, i) => (
        <Link key={n.slug} href={`/solutions/${n.slug}`}
          className="rise group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 border border-white/15 bg-navy-900/90 px-2.5 py-2 text-xs font-medium sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-sm text-white shadow-lg backdrop-blur transition-colors hover:border-gold"
          style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${0.5 + i * 0.12}s` }}>
          <Icon name={n.icon} className="h-5 w-5 text-gold" />
          {n.label}
          <Icon name="arrow" className="h-3.5 w-3.5 -translate-x-1 text-gold opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
        </Link>
      ))}
    </div>
  );
}
