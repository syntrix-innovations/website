// Isometric "how it works" scene for AquaNex. Pure SVG + CSS/SMIL, no JS.
// One 12s cycle in four 3s phases: Sense → Connect → Centralise → Inform.
// Palette and tag chips match the GrowNex scenes (greenhouse-iso).

import { Chips, type Chip } from "@/components/greenhouse-iso";

const S = 24; // px per grid unit
const OX = 300;
const OY = 120;
type Pt = readonly [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (...p: Pt[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
const quad = (x: number, y: number, w: number, d: number, z = 0) => pts(P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z));
// A circle of radius r on the ground, seen isometrically.
const ground = (r: number) => ({ rx: r * S * 1.2247, ry: r * S * 0.7071 });

type Faces = { top: string; left: string; right: string };
function Box({ x, y, w, d, h, z = 0, c }: { x: number; y: number; w: number; d: number; h: number; z?: number; c: Faces }) {
  const z1 = z + h;
  return (
    <g>
      <polygon points={pts(P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z1), P(x, y + d, z1))} fill={c.left} />
      <polygon points={pts(P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z1), P(x + w, y, z1))} fill={c.right} />
      <polygon points={quad(x, y, w, d, z1)} fill={c.top} />
    </g>
  );
}

// Phase offset for CSS: element k is "on" during seconds [3k, 3k+3) of every 12s cycle.
const phase = (k: number) => ({ animationDelay: `${k === 0 ? 0 : -(12 - 3 * k)}s` });

const LAND = { w: 15.6, d: 12.4 };
const cols = [0.5, 5.5, 10.5];
const rows = [0.5, 4.5, 8.5];
const FW = 4.6;
const FD = 3.4;
const fieldCentre = (c: number, r: number) => ({ x: cols[c] + FW / 2, y: rows[r] + FD / 2 });

const MASTER = fieldCentre(1, 1);
// Sensor nodes, and where each one sends its readings (another node or the master).
const SENSORS = [
  { id: "a", ...fieldCentre(0, 0), to: "m" },
  { id: "b", ...fieldCentre(2, 0), to: "m" },
  { id: "c", ...fieldCentre(0, 1), to: "m" },
  { id: "d", ...fieldCentre(0, 2), to: "e" },
  { id: "e", ...fieldCentre(1, 2), to: "m" },
  { id: "f", ...fieldCentre(2, 2), to: "g" },
  { id: "g", ...fieldCentre(2, 1), to: "m" },
];
const TREES = [
  { x: 5.05, y: -0.1, r: 12 },
  { x: 15.5, y: 4.1, r: 11 },
  { x: -0.1, y: 8.4, r: 11 },
  { x: 15.5, y: 0.3, r: 9 },
  { x: 10.1, y: 12.6, r: 10 },
];

// Phone tiles: water level per field (Field 3 is the dry one).
const FIELDS: [string, string][] = [["82%", "#d9efc8"], ["76%", "#d9efc8"], ["Low", "#ffe6b3"], ["80%", "#cfe7f4"], ["Good", "#d9efc8"], ["71%", "#cfe7f4"]];

const post: Faces = { top: "#ffffff", left: "#f1f4f7", right: "#d3dae2" };
const band: Faces = { top: "#c4f07a", left: "#9fd657", right: "#7fb83d" };
const H = { s: 2.1, m: 2.7 };
const tipOf = (n: { x: number; y: number }, master = false) => P(n.x, n.y, (master ? H.m : H.s) + 0.95);

function Node({ x, y, master = false }: { x: number; y: number; master?: boolean }) {
  const h = master ? H.m : H.s;
  const w = master ? 0.72 : 0.5;
  const pw = master ? 1.05 : 0.8;
  const [bx, by] = P(x, y);
  const [tx, ty] = tipOf({ x, y }, master);
  const [cx, cy] = P(x, y, h + 0.2);
  const g = ground(master ? 1.15 : 0.9);
  const grid = [1 / 3, 2 / 3];
  const px = x - pw / 2;
  const py = y - pw / 2;
  const pz = h + 0.18;
  return (
    <g>
      {/* glow pad on the crop */}
      <ellipse cx={bx} cy={by} {...g} fill="url(#pad)" />
      <ellipse cx={bx} cy={by} rx={g.rx * 0.55} ry={g.ry * 0.55} fill="none" stroke="#d6ff8f" strokeWidth="2" opacity="0.9" />
      <ellipse cx={bx} cy={by} rx={g.rx * 0.55} ry={g.ry * 0.55} fill="none" stroke="#c4f07a" strokeWidth="2" className="iso-ring" style={phase(master ? 2 : 0)} />
      <ellipse cx={bx + 10} cy={by + 2} rx={w * 26} ry={w * 9} fill="#1f4d12" opacity="0.25" />
      {/* housing */}
      <Box x={x - w / 2} y={y - w / 2} w={w} d={w} h={h} c={post} />
      <Box x={x - w / 2 - 0.01} y={y - w / 2 - 0.01} w={w + 0.02} d={w + 0.02} h={0.14} z={h - (master ? 0.75 : 0.6)} c={band} />
      <polygon points={pts(P(x - w / 2 + 0.1, y + w / 2, h - 1.25), P(x + w / 2 - 0.1, y + w / 2, h - 1.25), P(x + w / 2 - 0.1, y + w / 2, h - 0.95), P(x - w / 2 + 0.1, y + w / 2, h - 0.95))} fill="#d9e0e8" />
      {/* solar panel */}
      <Box x={x - 0.08} y={y - 0.08} w={0.16} d={0.16} h={0.18} z={h} c={post} />
      <Box x={px} y={py} w={pw} d={pw} h={0.06} z={pz} c={{ top: "#244a86", left: "#cfd6de", right: "#aeb8c4" }} />
      <g stroke="#6f95cf" strokeWidth="0.7" opacity="0.8">
        {grid.map((t) => (
          <path key={t} d={`M${P(px + pw * t, py, pz + 0.06).join(" ")} L${P(px + pw * t, py + pw, pz + 0.06).join(" ")} M${P(px, py + pw * t, pz + 0.06).join(" ")} L${P(px + pw, py + pw * t, pz + 0.06).join(" ")}`} />
        ))}
      </g>
      {/* antenna */}
      <path d={`M${cx + 8} ${cy - 2} L${tx + 8} ${ty}`} stroke="#4b5567" strokeWidth={master ? 2 : 1.6} strokeLinecap="round" />
      <circle cx={tx + 8} cy={ty} r={master ? 10 : 8} fill="#c4f07a" className="iso-glow" style={phase(master ? 2 : 0)} />
      <circle cx={tx + 8} cy={ty} r={master ? 3.2 : 2.6} fill="#8cd23f" />
    </g>
  );
}

function Tree({ x, y, r }: { x: number; y: number; r: number }) {
  const [bx, by] = P(x, y);
  return (
    <g>
      <ellipse cx={bx + r * 0.6} cy={by + 2} rx={r * 1.1} ry={r * 0.4} fill="#1f4d12" opacity="0.2" />
      <path d={`M${bx} ${by} V${by - r * 1.2}`} stroke="#7a5b3a" strokeWidth="3" strokeLinecap="round" />
      <circle cx={bx} cy={by - r * 1.7} r={r} fill="url(#tree)" />
    </g>
  );
}

// Data packet riding a path during [from, to] of the 12s cycle.
function Packet({ path, from, to, r = 3.5 }: { path: string; from: number; to: number; r?: number }) {
  return (
    <g opacity="0" className="pulse">
      <circle r={r + 5} fill="#d6ff8f" opacity="0.45" />
      <circle r={r} fill="#ffffff" />
      <animateMotion dur="12s" repeatCount="indefinite" path={path} keyPoints="0;0;1;1" keyTimes={`0;${from};${to};1`} calcMode="linear" />
      <animate attributeName="opacity" dur="12s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes={`0;${from};${from + 0.01};${to};${to + 0.01};1`} />
    </g>
  );
}

const arc = (a: Pt, b: Pt, lift = 40) =>
  `M${(a[0] + 8).toFixed(1)} ${a[1].toFixed(1)} Q${((a[0] + b[0]) / 2 + 8).toFixed(1)} ${((a[1] + b[1]) / 2 - lift).toFixed(1)} ${(b[0] + 8).toFixed(1)} ${b[1].toFixed(1)}`;

export function AquaNexIso() {
  const M = tipOf(MASTER, true);
  const tips: Record<string, Pt> = { m: M, ...Object.fromEntries(SENSORS.map((s) => [s.id, tipOf(s)])) };
  // Nodes that relay through another node send first.
  const hops = SENSORS.map((s) => ({ d: arc(tips[s.id], tips[s.to]), relay: s.to !== "m" }));
  const cloud: Pt = [560, 52];
  const phone = { x: 680, y: 62 };
  const CHIPS: Chip[] = [
    { x: 150, y: 118, text: "Water level · Normal", tone: "ok", to: P(SENSORS[0].x, SENSORS[0].y) },
    { x: 640, y: 420, text: "Master node · senses its field too", tone: "act", to: P(MASTER.x + 0.4, MASTER.y + 0.4) },
  ];
  const up = `M${M[0] + 8} ${M[1]} C${M[0] + 30} ${M[1] - 80} ${cloud[0] - 90} ${cloud[1] + 10} ${cloud[0] - 44} ${cloud[1] + 6}`;
  const down = `M${cloud[0] + 46} ${cloud[1] + 6} C${cloud[0] + 100} ${cloud[1] + 4} ${phone.x + 30} ${phone.y - 20} ${phone.x + 44} ${phone.y + 4}`;

  const things = [
    ...TREES.map((t) => ({ k: t.x + t.y, el: <Tree key={`t${t.x}${t.y}`} {...t} /> })),
    ...SENSORS.map((s) => ({ k: s.x + s.y, el: <Node key={s.id} x={s.x} y={s.y} /> })),
    { k: MASTER.x + MASTER.y, el: <Node key="m" {...MASTER} master /> },
  ].sort((a, b) => a.k - b.k);

  const dots = { fill: "none", strokeLinecap: "round" as const, strokeDasharray: "0.1 9.9", className: "iso-flow" };

  return (
    <svg viewBox="0 0 800 500" className="h-auto w-full" role="img" aria-label="Sensor nodes spread across green crop fields pass readings wirelessly from node to node to a master node in the centre field, which also senses its own field. The master node sends everything to the cloud and on to your phone.">
      <defs>
        <linearGradient id="soilL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98a52" />
          <stop offset="1" stopColor="#8a6136" />
        </linearGradient>
        <linearGradient id="soilR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9c7140" />
          <stop offset="1" stopColor="#6e4b28" />
        </linearGradient>
        <linearGradient id="crop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c6e6a4" />
          <stop offset="1" stopColor="#9fd07a" />
        </linearGradient>
        <linearGradient id="cropDry" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe6b8" />
          <stop offset="1" stopColor="#dccf8a" />
        </linearGradient>
        <radialGradient id="pad">
          <stop offset="0" stopColor="#e4ff9e" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#c4f07a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c4f07a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tree" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8fd05c" />
          <stop offset="1" stopColor="#3f8a2e" />
        </radialGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9ecc4" />
          <stop offset="1" stopColor="#bcd9a0" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1f3a2a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Land: thick soil block with a grass lip */}
      <polygon points={pts(P(0, LAND.d), P(LAND.w, LAND.d), P(LAND.w, LAND.d, -1), P(0, LAND.d, -1))} fill="url(#soilL)" />
      <polygon points={pts(P(LAND.w, 0), P(LAND.w, LAND.d), P(LAND.w, LAND.d, -1), P(LAND.w, 0, -1))} fill="url(#soilR)" />
      <polygon points={pts(P(0, LAND.d), P(LAND.w, LAND.d), P(LAND.w, LAND.d, -0.2), P(0, LAND.d, -0.2))} fill="#7cb94a" />
      <polygon points={pts(P(LAND.w, 0), P(LAND.w, LAND.d), P(LAND.w, LAND.d, -0.2), P(LAND.w, 0, -0.2))} fill="#62a03a" />
      <polygon points={quad(0, 0, LAND.w, LAND.d)} fill="url(#grass)" />

      {/* Crop fields */}
      {rows.map((y, r) => cols.map((x, c) => {
        const dry = c === 2 && r === 0; // "Field 3" on the phone
        const lines = [];
        for (let yy = y + 0.22; yy < y + FD - 0.1; yy += 0.3) lines.push(yy);
        return (
          <g key={`${c}${r}`}>
            <Box x={x} y={y} w={FW} d={FD} h={0.32} c={{ top: dry ? "url(#cropDry)" : "url(#crop)", left: dry ? "#b9ad66" : "#7cb94a", right: dry ? "#a09452" : "#62a03a" }} />
            {lines.map((yy) => (
              <path key={yy} d={`M${P(x + 0.12, yy, 0.32).join(" ")} L${P(x + FW - 0.12, yy, 0.32).join(" ")}`} stroke={dry ? "#c8b86b" : "#5fb33f"} strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 7" opacity="0.9" />
            ))}
          </g>
        );
      }))}

      {things.map((t) => t.el)}

      {/* Wireless hops: glowing dotted arcs */}
      <g filter="url(#glow)">
        {hops.map((h) => <path key={h.d} d={h.d} stroke="#c4f07a" strokeWidth="4" {...dots} />)}
        <path d={up} stroke="#7cc242" strokeWidth="3.5" {...dots} />
        <path d={down} stroke="#7cc242" strokeWidth="3.5" {...dots} />
      </g>

      {/* Cloud */}
      <g transform={`translate(${cloud[0]} ${cloud[1]})`}>
        <circle cx="0" cy="0" r="56" fill="#c4f07a" className="iso-glow" style={phase(2)} />
        <g fill="#ffffff" filter="url(#soft)">
          <circle cx="-22" cy="8" r="20" />
          <circle cx="4" cy="-8" r="27" />
          <circle cx="30" cy="8" r="18" />
          <rect x="-42" y="6" width="88" height="22" rx="11" />
        </g>
      </g>

      {/* Phone (GrowNex style) */}
      <g transform={`translate(${phone.x} ${phone.y})`} filter="url(#soft)">
        <rect width="104" height="206" rx="20" fill="#2f6b2a" />
        <rect x="3" y="3" width="98" height="200" rx="17" fill="#3e8a35" />
        <rect x="8" y="8" width="88" height="190" rx="13" fill="#ffffff" />
      </g>
      <g transform={`translate(${phone.x} ${phone.y})`}>
        <rect x="38" y="15" width="28" height="8" rx="4" fill="#1d2a20" />
        <text x="17" y="40" fontSize="9" fontWeight="700" fill="#17251a">My fields</text>
        {FIELDS.map(([v, c], i) => (
          <g key={i} transform={`translate(${17 + (i % 3) * 24} ${48 + Math.floor(i / 3) * 30})`}>
            <rect width="21" height="26" rx="4" fill={c} />
            <text x="10.5" y="10" textAnchor="middle" fontSize="6" fill="#5b6b5d">F{i + 1}</text>
            <text x="10.5" y="20" textAnchor="middle" fontSize="7" fontWeight="700" fill="#17251a">{v}</text>
          </g>
        ))}
        <text x="17" y="125" fontSize="8" fill="#5b6b5d">Water level · 7 days</text>
        <path d="M18 168 l12-8 12 4 12-12 12 5 16-15" stroke="#5bad3f" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 176 H86" stroke="#dfe6d6" />
      </g>
      <g className="iso-pop" style={phase(3)}>
        <Chips chips={[{ x: phone.x - 82, y: phone.y + 150, text: "Field 3 · Low water", tone: "warn" }]} />
      </g>
      <Chips chips={CHIPS} />

      {/* Packets: relayed hops first, then into the master, then up and out */}
      {hops.map((h, i) => (
        <Packet key={h.d} path={h.d} from={(h.relay ? 0.25 : 0.33) + (i % 3) * 0.02} to={(h.relay ? 0.33 : 0.46) + (i % 3) * 0.02} />
      ))}
      <Packet path={up} from={0.52} to={0.68} r={4} />
      <Packet path={down} from={0.76} to={0.86} r={4} />
    </svg>
  );
}

export const isoSteps = [
  { title: "Sense", text: "Sensor nodes spread across your fields keep watch on the water, day and night." },
  { title: "Connect", text: "Readings hop wirelessly from node to node, so even distant fields reach the master node." },
  { title: "Centralise", text: "The master node, which also senses its own field, gathers everything and shares it securely online." },
  { title: "Inform", text: "You see every field on your phone or computer, with an alert when one needs attention." },
];

export function IsoSteps() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {isoSteps.map((s, i) => (
        <li key={s.title} className="iso-step rounded-2xl border border-line bg-white p-5" style={phase(i)}>
          <p className="flex items-center gap-2 text-sm font-bold text-brand">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-brand-dark">{i + 1}</span>
            {s.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
