// Cross-section of a rice field for each Alternate Wetting & Drying step.
// Same palette and tag chips as the GrowNex / AquaNex scenes. Pure SVG + CSS.
import { Chips, type Chip } from "@/components/greenhouse-iso";

const GROUND = 100; // soil surface
const SAFE = 136; // "time to irrigate" depth on the tube
const STAGES = [
  { water: 86, roots: 16, chip: { text: "Water +5 cm · flooded", tone: "info" } },
  { water: 120, roots: 28, chip: { text: "Water −8 cm · drying", tone: "ok" } },
  { water: 140, roots: 34, chip: { text: "Water −15 cm · irrigate now", tone: "warn" } },
] as const;
const HILLS = [62, 112, 162, 212];
const TUBE = 248;
const NODE = 276;

function Rice({ x, roots, dry }: { x: number; roots: number; dry: boolean }) {
  const leaf = dry ? "#7fb83d" : "#5fb33f";
  return (
    <g>
      {/* roots */}
      <g stroke="#e9dfc4" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.9">
        {[-10, -5, 0, 5, 10].map((dx) => (
          <path key={dx} d={`M${x} ${GROUND} q${dx * 0.4} ${roots * 0.5} ${dx} ${roots}`} />
        ))}
        <path d={`M${x - 3} ${GROUND + 6} q-6 ${roots * 0.4} -9 ${roots * 0.7}`} />
        <path d={`M${x + 3} ${GROUND + 6} q6 ${roots * 0.4} 9 ${roots * 0.7}`} />
      </g>
      {/* blades */}
      <g fill="none" strokeLinecap="round">
        <path d={`M${x} ${GROUND} C${x - 2} 80 ${x - 10} 62 ${x - 20} 50`} stroke={leaf} strokeWidth="2.4" />
        <path d={`M${x} ${GROUND} C${x + 2} 78 ${x + 12} 60 ${x + 22} 52`} stroke={leaf} strokeWidth="2.4" />
        <path d={`M${x} ${GROUND} C${x - 1} 76 ${x - 4} 52 ${x - 7} 36`} stroke="#4f9b34" strokeWidth="2.6" />
        <path d={`M${x} ${GROUND} C${x + 1} 74 ${x + 5} 50 ${x + 9} 38`} stroke="#4f9b34" strokeWidth="2.6" />
        <path d={`M${x} ${GROUND} C${x} 70 ${x} 46 ${x + 1} 30`} stroke="#3f8a2e" strokeWidth="2.8" />
      </g>
      {/* grain heads */}
      <path d={`M${x + 1} 30 q6 2 9 10`} stroke="#c8b86b" strokeWidth="2" fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((k) => <ellipse key={k} cx={x + 4 + k * 2.4} cy={32 + k * 3} rx="1.8" ry="1.2" fill="#dccf8a" />)}
    </g>
  );
}

export function AwdStage({ stage }: { stage: 0 | 1 | 2 }) {
  const s = STAGES[stage];
  const id = `awd${stage}`;
  const flooded = s.water < GROUND;
  // Chips are centred on x; pin this one to the top-left corner.
  const chips: Chip[] = [{ x: (s.chip.text.length * 6.1 + 30) / 2 + 6, y: 17, text: s.chip.text, tone: s.chip.tone as Chip["tone"] }];

  return (
    <svg viewBox="0 0 320 180" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef8ff" />
          <stop offset="1" stopColor="#f6fbf1" />
        </linearGradient>
        <linearGradient id={`${id}-soil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98a52" />
          <stop offset="0.55" stopColor="#9c7140" />
          <stop offset="1" stopColor="#6e4b28" />
        </linearGradient>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ef" stopOpacity="0.85" />
          <stop offset="1" stopColor="#4b9bcc" stopOpacity="0.7" />
        </linearGradient>
        <pattern id={`${id}-grain`} width="9" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="#6e4b28" opacity="0.35" />
          <circle cx="6.5" cy="5" r="0.6" fill="#e9dfc4" opacity="0.35" />
        </pattern>
        <pattern id={`${id}-wet`} width="12" height="9" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#8fd0ef" opacity="0.55" />
          <circle cx="9" cy="7" r="0.8" fill="#8fd0ef" opacity="0.4" />
        </pattern>
        <clipPath id={`${id}-field`}><rect x="22" y="0" width="276" height="180" /></clipPath>
      </defs>

      <rect width="320" height="180" fill={`url(#${id}-sky)`} />

      {/* Sun while the field dries */}
      {stage === 1 && (
        <g transform="translate(196 26)">
          <circle r="20" fill="#f9b000" opacity="0.12" />
          <g className="gh-spin gh-slow">
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d="M0 -17 V-13" stroke="#f9b000" strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 36})`} />
            ))}
          </g>
          <circle r="9" fill="#ffc53d" />
        </g>
      )}

      {/* Soil, with the wet zone below the water table */}
      <rect x="0" y={GROUND} width="320" height={180 - GROUND} fill={`url(#${id}-soil)`} />
      <rect x="0" y={GROUND} width="320" height={180 - GROUND} fill={`url(#${id}-grain)`} />
      <rect x="0" y={Math.max(s.water, GROUND)} width="320" height={180 - Math.max(s.water, GROUND)} fill="#3b2a18" opacity="0.38" />
      <rect x="0" y={Math.max(s.water, GROUND)} width="320" height={180 - Math.max(s.water, GROUND)} fill={`url(#${id}-wet)`} />
      {!flooded && <path d={`M0 ${s.water} H320`} stroke="#8fd0ef" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.9" />}
      {/* drying cracks */}
      {stage === 2 && (
        <g stroke="#6e4b28" strokeWidth="1" fill="none" opacity="0.6">
          <path d="M40 100 l3 6 -2 5" /><path d="M92 100 l-2 5 3 4" /><path d="M140 100 l2 7" /><path d="M190 100 l-3 5 2 5" />
        </g>
      )}

      {/* Standing water (flooded) */}
      {flooded && (
        <g clipPath={`url(#${id}-field)`}>
          <rect x="22" y={s.water} width="276" height={GROUND - s.water} fill={`url(#${id}-water)`} />
          <path className="awd-wave" d={`M0 ${s.water} ${Array.from({ length: 14 }, () => "q8 -3 16 0 q8 3 16 0").join(" ")}`} stroke="#ffffff" strokeWidth="1.4" fill="none" opacity="0.8" />
        </g>
      )}

      {/* Field banks */}
      {[[0, 24], [296, 24]].map(([x, w]) => (
        <g key={x}>
          <path d={`M${x} ${GROUND} V84 Q${x + w / 2} 78 ${x + w} 84 V${GROUND} Z`} fill="#9c7140" />
          <path d={`M${x} 86 Q${x + w / 2} 78 ${x + w} 86 V84 Q${x + w / 2} 76 ${x} 84 Z`} fill="#7cb94a" />
        </g>
      ))}

      {HILLS.map((x) => <Rice key={x} x={x} roots={s.roots} dry={stage === 2} />)}

      {/* Perforated field tube with a depth scale */}
      <g>
        <rect x={TUBE - 6} y="78" width="12" height="74" rx="2" fill="#ffffff" fillOpacity="0.35" stroke="#e6eaee" strokeWidth="1.5" />
        <rect x={TUBE - 4.5} y={s.water} width="9" height={152 - s.water - 1} fill="#4b9bcc" opacity="0.75" />
        {[106, 114, 122, 130, 138, 146].map((y) => (
          <g key={y}><circle cx={TUBE - 3} cy={y} r="1" fill="#6e4b28" /><circle cx={TUBE + 3} cy={y + 4} r="1" fill="#6e4b28" /></g>
        ))}
        {[GROUND, 112, 124, SAFE].map((y) => <path key={y} d={`M${TUBE + 6} ${y} h4`} stroke="#ffffff" strokeWidth="1.2" />)}
        <path d={`M${TUBE - 14} ${SAFE} H${TUBE + 14}`} stroke="#f5a524" strokeWidth="1.6" strokeDasharray="3 2" />
        <text x={TUBE - 16} y={SAFE + 3} textAnchor="end" fontSize="7" fontWeight="700" fill="#ffe6b3">safe level</text>
      </g>

      {/* AquaNex node */}
      <g>
        <rect x={NODE - 4} y="44" width="8" height={GROUND - 44} fill="#ffffff" />
        <rect x={NODE} y="44" width="4" height={GROUND - 44} fill="#d3dae2" />
        <rect x={NODE - 4.5} y="64" width="9" height="4" fill="#c4f07a" />
        <path d={`M${NODE - 14} 42 L${NODE + 12} 36 L${NODE + 14} 40 L${NODE - 12} 46 Z`} fill="#244a86" stroke="#cfd6de" strokeWidth="1" />
        <path d={`M${NODE - 1} 42 L${NODE + 1} 39`} stroke="#6f95cf" strokeWidth="0.8" />
        <path d={`M${NODE + 3} 44 V24`} stroke="#4b5567" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx={NODE + 3} cy="23" r="2.4" fill="#8cd23f" />
        <circle cx={NODE + 3} cy="23" r="6" fill="#c4f07a" opacity="0.5" className={stage === 2 ? "gh-blink" : undefined} />
        {/* probe down the tube */}
        <path d={`M${NODE - 4} 72 H${TUBE} V${s.water}`} stroke="#4b5567" strokeWidth="1" fill="none" strokeDasharray="2 2" />
        {stage === 2 && (
          <g stroke="#5bad3f" strokeWidth="1.6" fill="none" strokeLinecap="round" className="gh-blink">
            <path d={`M${NODE + 11} 17 a10 10 0 0 1 0 12`} /><path d={`M${NODE + 15} 13 a15 15 0 0 1 0 20`} />
          </g>
        )}
      </g>

      {/* Water seeping down while it dries */}
      {stage === 1 && [52, 136, 186].map((x, i) => (
        <path key={x} d={`M${x} 106 v8 m-3 -3 l3 3 3 -3`} stroke="#8fd0ef" strokeWidth="1.4" fill="none" strokeLinecap="round" className="gh-drop" style={{ animationDelay: `${i * 0.45}s` }} />
      ))}

      <Chips chips={chips} />
    </svg>
  );
}
