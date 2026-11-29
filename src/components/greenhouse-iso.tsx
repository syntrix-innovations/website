// Isometric greenhouse for GrowNex. One drawing, five scenes that tell the story:
// overview (sense + app), climate (vents + fans), mist (pump + mist valve), irrigate (drip), feed (nutrient tank).
// Pure SVG + CSS (+ a little SMIL), no JS.

export type GreenhouseScene = "overview" | "climate" | "mist" | "irrigate" | "feed";

const S = 22;
const OX = 200;
const OY = 120;
type Pt = readonly [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (...p: Pt[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
const quad = (x: number, y: number, w: number, d: number, z = 0) => pts(P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z));
const line = (a: Pt, b: Pt) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
// Draw flat things on a wall: local (u, v) → wall plane. "x" walls run along x (front/back), "y" walls along y (gables).
const onWall = (axis: "x" | "y", at: Pt) =>
  axis === "x" ? `matrix(${0.866 * S} ${0.5 * S} 0 ${S} ${at[0]} ${at[1]})` : `matrix(${-0.866 * S} ${0.5 * S} 0 ${S} ${at[0]} ${at[1]})`;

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

// Greenhouse: 12 × 7, walls 2.6 high, ridge 4.4 along the middle.
const W = 12;
const D = 7;
const WALL = 2.6;
const RIDGE = 4.4;
const MID = D / 2;
const roofZ = (y: number) => WALL + (RIDGE - WALL) * (1 - Math.abs(y - MID) / MID);

const glass = { fill: "#e3f4ff", fillOpacity: 0.3, stroke: "#ffffff", strokeWidth: 1.4, strokeLinejoin: "round" as const };
const benchC: Faces = { top: "#e6eaee", left: "#c3ccd5", right: "#a7b2be" };
const potC: Faces = { top: "#8a4f2e", left: "#c9784a", right: "#a9603a" };
const benches = [1.0, 4.4];
const plantsX = Array.from({ length: 8 }, (_, i) => 1.6 + i * 1.25);
const nozzles = Array.from({ length: 9 }, (_, i) => 1.2 + i * 1.2);

type Tone = "ok" | "warn" | "act" | "info";
export type Chip = { x: number; y: number; text: string; tone: Tone; to?: Pt };

export function Chips({ chips }: { chips: Chip[] }) {
  const dot = { ok: "#5bad3f", warn: "#f5a524", act: "#c4f07a", info: "#7fb2e5" };
  return (
    <g>
      {chips.map((c) => {
        const w = c.text.length * 6.1 + 30;
        const dark = c.tone === "act";
        return (
          <g key={c.text}>
            {c.to && <path d={line([c.x, c.y], c.to)} stroke={dark ? "#1e5514" : "#5b6b5d"} strokeWidth="1" strokeDasharray="3 3" />}
            {c.to && <circle cx={c.to[0]} cy={c.to[1]} r="3" fill={dark ? "#1e5514" : "#5b6b5d"} />}
            <g transform={`translate(${c.x - w / 2} ${c.y - 13})`}>
              <rect width={w} height="26" rx="13" fill={dark ? "#1e5514" : "#ffffff"} stroke={dark ? "none" : "#dfe6d6"} />
              <circle cx="14" cy="13" r="4" fill={dot[c.tone]} className={c.tone === "warn" ? "gh-blink" : undefined} />
              <text x="24" y="17" fontSize="11" fontWeight="600" fill={dark ? "#ffffff" : "#17251a"}>{c.text}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
}

function Tree({ x, y, r }: { x: number; y: number; r: number }) {
  const [bx, by] = P(x, y);
  return (
    <g>
      <ellipse cx={bx + r * 0.6} cy={by + 2} rx={r * 1.1} ry={r * 0.4} fill="#1f4d12" opacity="0.18" />
      <path d={`M${bx} ${by} V${by - r * 1.2}`} stroke="#7a5b3a" strokeWidth="3" strokeLinecap="round" />
      <circle cx={bx} cy={by - r * 1.7} r={r} fill="url(#gh-tree)" />
    </g>
  );
}

function Plant({ x, y, z, dry }: { x: number; y: number; z: number; dry: boolean }) {
  const [lx, ly] = P(x, y, z + 0.62);
  return (
    <g>
      <Box x={x - 0.17} y={y - 0.17} w={0.34} d={0.34} h={0.28} z={z} c={potC} />
      <circle cx={lx - 4} cy={ly + 2} r="6" fill={dry ? "#a7b552" : "#4f9b34"} />
      <circle cx={lx + 4} cy={ly + 1} r="6.5" fill={dry ? "#b9c45e" : "#5fb33f"} />
      <circle cx={lx} cy={ly - 4} r="7" fill={dry ? "#c8cf6b" : "url(#gh-leaf)"} />
    </g>
  );
}

const SCENES: Record<GreenhouseScene, Chip[]> = {
  overview: [
    { x: 455, y: 58, text: "Air · 24°C", tone: "ok", to: P(6, MID, 3.05) },
    { x: 475, y: 96, text: "Humidity · 68%", tone: "ok", to: P(6.1, MID, 3.05) },
    { x: 108, y: 352, text: "Soil moisture · 41%", tone: "ok", to: P(4.1, 5.0, 1.3) },
  ],
  climate: [
    { x: 455, y: 58, text: "Air · 31°C · too warm", tone: "warn", to: P(6, MID, 3.05) },
    { x: 468, y: 100, text: "Roof vent opening", tone: "act", to: P(7.6, 4.4, 4.5) },
    { x: 470, y: 230, text: "Fans on", tone: "act", to: P(W, 1.9, 1.5) },
  ],
  mist: [
    { x: 455, y: 58, text: "Humidity · 52% · too dry", tone: "warn", to: P(6, MID, 3.05) },
    { x: 470, y: 112, text: "Mist valve open", tone: "act", to: P(10.8, MID, 3.7) },
    { x: 482, y: 300, text: "Pressure pump on", tone: "act", to: P(14.15, 3.3, 0.6) },
    { x: 130, y: 360, text: "Mist only flows while the pump runs", tone: "info" },
  ],
  irrigate: [
    { x: 108, y: 352, text: "Soil · 24% · dry", tone: "warn", to: P(4.1, 5.0, 1.3) },
    { x: 470, y: 100, text: "Drip valve open", tone: "act", to: P(10.9, 5.15, 0.9) },
    { x: 482, y: 300, text: "Pump on · stops on its own", tone: "act", to: P(14.15, 3.3, 0.6) },
  ],
  feed: [
    { x: 470, y: 58, text: "Nutrient level · in range", tone: "ok", to: P(14.4, 1.5, 2.4) },
    { x: 485, y: 100, text: "Tank · 35% · refill soon", tone: "warn", to: P(14.9, 1.5, 1.2) },
    { x: 120, y: 352, text: "Water temperature · 22°C", tone: "ok", to: P(3.6, 1.9, 1.3) },
  ],
};

export function GreenhouseIso({ scene = "overview", className = "" }: { scene?: GreenhouseScene; className?: string }) {
  const climate = scene === "climate";
  const mist = scene === "mist";
  const drip = scene === "irrigate";
  const feed = scene === "feed";
  const pumpOn = mist || drip;
  const phone = scene === "overview";

  const ventClosed = pts(P(4, MID, RIDGE), P(8, MID, RIDGE), P(8, MID + 1.1, roofZ(MID + 1.1)), P(4, MID + 1.1, roofZ(MID + 1.1)));
  const ventOpen = pts(P(4, MID, RIDGE), P(8, MID, RIDGE), P(8, MID + 1.05, RIDGE + 0.55), P(4, MID + 1.05, RIDGE + 0.55));
  const sensor = P(6, MID, 3.05);
  const antenna = P(13.4, 5.95, 2.9);
  const toPhone = `M${antenna[0]} ${antenna[1]} C${antenna[0] + 60} ${antenna[1] - 120} ${520} ${120} ${548} ${150}`;
  const pipe = [P(13.8, 3.3, 0.25), P(W, 3.3, 0.25)] as const;

  return (
    <svg viewBox={phone ? "0 10 640 410" : "0 10 600 410"} className={`h-auto w-full ${className}`} role="img"
      aria-label={{
        overview: "A greenhouse with a GrowNex controller outside. Sensors inside read the air and soil, and the readings reach your phone.",
        climate: "On a hot day GrowNex opens the roof vent and starts the fans.",
        mist: "When the air is too dry, the pressure pump starts and the mist line sprays a fine mist over the plants.",
        irrigate: "When the soil dries out, the drip valve opens and water reaches each plant, then stops on its own.",
        feed: "GrowNex checks the nutrient tank and warns you before it runs low.",
      }[scene]}>
      <defs>
        <linearGradient id="gh-grass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9ecc4" />
          <stop offset="1" stopColor="#bcd9a0" />
        </linearGradient>
        <linearGradient id="gh-soilL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98a52" />
          <stop offset="1" stopColor="#8a6136" />
        </linearGradient>
        <linearGradient id="gh-soilR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9c7140" />
          <stop offset="1" stopColor="#6e4b28" />
        </linearGradient>
        <radialGradient id="gh-leaf" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#9ad866" />
          <stop offset="1" stopColor="#4f9b34" />
        </radialGradient>
        <radialGradient id="gh-tree" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8fd05c" />
          <stop offset="1" stopColor="#3f8a2e" />
        </radialGradient>
        <radialGradient id="gh-sun">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="1" stopColor="#f9b000" />
        </radialGradient>
        <linearGradient id="gh-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ef" />
          <stop offset="1" stopColor="#4b9bcc" />
        </linearGradient>
        <filter id="gh-soft" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1f3a2a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Sun (climate) */}
      {climate && (
        <g transform="translate(58 62)">
          <circle r="44" fill="#f9b000" opacity="0.12" />
          <g className="gh-spin gh-slow">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 -34 V-26" stroke="#f9b000" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r="20" fill="url(#gh-sun)" />
        </g>
      )}

      {/* Ground */}
      <polygon points={pts(P(-0.5, 8.5), P(16, 8.5), P(16, 8.5, -0.8), P(-0.5, 8.5, -0.8))} fill="url(#gh-soilL)" />
      <polygon points={pts(P(16, -0.5), P(16, 8.5), P(16, 8.5, -0.8), P(16, -0.5, -0.8))} fill="url(#gh-soilR)" />
      <polygon points={pts(P(-0.5, 8.5), P(16, 8.5), P(16, 8.5, -0.15), P(-0.5, 8.5, -0.15))} fill="#7cb94a" />
      <polygon points={pts(P(16, -0.5), P(16, 8.5), P(16, 8.5, -0.15), P(16, -0.5, -0.15))} fill="#62a03a" />
      <polygon points={quad(-0.5, -0.5, 16.5, 9)} fill="url(#gh-grass)" />
      <polygon points={quad(W, 4.9, 4, 1.2)} fill="#e9dfc4" />
      <polygon points={quad(-0.2, -0.2, W + 0.4, D + 0.4)} fill="#a9b3a0" opacity="0.5" />

      {/* Greenhouse: back panes, interior, then front panes so you can see inside */}
      <polygon points={quad(0, 0, W, D)} fill="#ddd6c4" />
      <polygon points={pts(P(0, 0), P(W, 0), P(W, 0, WALL), P(0, 0, WALL))} {...glass} fillOpacity={0.45} />
      <polygon points={pts(P(0, 0), P(0, D), P(0, D, WALL), P(0, MID, RIDGE), P(0, 0, WALL))} {...glass} fillOpacity={0.45} />
      <polygon points={pts(P(0, 0, WALL), P(W, 0, WALL), P(W, MID, RIDGE), P(0, MID, RIDGE))} {...glass} fillOpacity={0.4} />
      <g stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1">
        {[2, 4, 6, 8, 10].map((x) => <path key={x} d={line(P(x, 0, 0), P(x, 0, WALL)) + line(P(x, 0, WALL), P(x, MID, RIDGE))} />)}
      </g>

      {/* Mist line under the ridge */}
      <path d={line(P(0.6, MID, 3.7), P(W - 0.6, MID, 3.7))} stroke="#8592a3" strokeWidth="2" />
      {nozzles.map((x) => {
        const [nx, ny] = P(x, MID, 3.65);
        return <circle key={x} cx={nx} cy={ny} r="2" fill="#5b6b7a" />;
      })}

      {/* Climate sensor hanging from the ridge */}
      <path d={line(P(6, MID, RIDGE), P(6, MID, 3.35))} stroke="#8592a3" strokeWidth="1.2" />
      <Box x={5.85} y={MID - 0.15} w={0.3} d={0.3} h={0.32} z={3.03} c={{ top: "#ffffff", left: "#eef1f4", right: "#cfd6de" }} />
      <circle cx={sensor[0]} cy={sensor[1]} r="2.4" fill="#5bad3f" className="gh-blink" />

      {/* Benches, drip lines, plants */}
      {benches.map((by) => (
        <g key={by}>
          <Box x={1} y={by} w={10} d={1.6} h={0.85} c={benchC} />
          <path d={line(P(1.1, by + 0.8, 0.87), P(10.9, by + 0.8, 0.87))} stroke={drip ? "#3d8fcf" : "#55606d"} strokeWidth="2" className={drip ? "iso-flow" : undefined} strokeDasharray={drip ? "6 4" : undefined} />
          {plantsX.flatMap((x) => [by + 0.45, by + 1.15].map((y) => (
            <g key={`${x}${y}`}>
              <Plant x={x} y={y} z={0.85} dry={drip && by > 2 && x < 6} />
              {drip && (() => {
                const [dx, dy] = P(x + 0.2, y + 0.2, 1.25);
                return <path d={`M${dx} ${dy} q-3.5 5.5 0 7.5 q3.5-2 0-7.5z`} fill="#2f86cc" className="gh-drop" style={{ animationDelay: `${((x * 7 + y * 3) % 10) / 7}s` }} />;
              })()}
            </g>
          )))}
        </g>
      ))}

      {/* Front panes */}
      <polygon points={ventClosed} fill="#7f97a6" opacity="0.55" />
      <polygon points={pts(P(0, MID, RIDGE), P(W, MID, RIDGE), P(W, D, WALL), P(0, D, WALL))} {...glass} />
      <polygon points={pts(P(0, D), P(W, D), P(W, D, WALL), P(0, D, WALL))} {...glass} fillOpacity={0.22} />
      <polygon points={pts(P(0, D), P(W, D), P(W, D, 0.45), P(0, D, 0.45))} fill="#f4f7fa" opacity="0.85" />
      <polygon points={pts(P(W, 0), P(W, D), P(W, D, WALL), P(W, MID, RIDGE), P(W, 0, WALL))} {...glass} fillOpacity={0.35} />
      <polygon points={pts(P(W, 0), P(W, D), P(W, D, 0.45), P(W, 0, 0.45))} fill="#e3e9ef" opacity="0.9" />
      <g stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.95">
        {[0, 2, 4, 6, 8, 10, 12].map((x) => <path key={x} d={line(P(x, D, 0), P(x, D, WALL)) + line(P(x, D, WALL), P(x, MID, RIDGE))} />)}
        {[0, 1.75, MID, 5.25, D].map((y) => <path key={y} d={line(P(W, y, 0), P(W, y, roofZ(y)))} />)}
        <path d={line(P(0, MID, RIDGE), P(W, MID, RIDGE))} strokeWidth="2.5" />
      </g>
      {/* Door */}
      <polygon points={pts(P(W, 4.9, 0), P(W, 6.1, 0), P(W, 6.1, 2.05), P(W, 4.9, 2.05))} fill="#cfe2ee" opacity="0.7" stroke="#ffffff" strokeWidth="1.5" />
      {/* Roof vent: opens on hot days */}
      <polygon points={ventClosed} fill="#eef8ff" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.5">
        {climate && <animate attributeName="points" dur="7s" repeatCount="indefinite" values={`${ventClosed};${ventOpen};${ventOpen};${ventClosed}`} keyTimes="0;0.25;0.8;1" />}
      </polygon>
      {/* Exhaust fan on the gable */}
      <g transform={onWall("y", P(W, 1.9, 1.5))}>
        <rect x="-0.75" y="-0.75" width="1.5" height="1.5" rx="0.12" fill="#dfe6ec" stroke="#ffffff" strokeWidth="0.06" />
        <circle r="0.62" fill="#5d6b7a" />
        <g className={climate ? "gh-spin" : undefined}>
          {[0, 120, 240].map((a) => <ellipse key={a} cx="0" cy="-0.3" rx="0.16" ry="0.3" fill="#e9eef3" transform={`rotate(${a})`} />)}
          <circle r="0.1" fill="#3b4652" />
        </g>
      </g>

      {/* Mist spray: drawn over the glass so it reads clearly */}
      {mist && (
        <g>
          {nozzles.flatMap((x, i) => [0, 1, 2].map((k) => {
            const [nx, ny] = P(x, MID, 3.6);
            return <circle key={`${x}${k}`} cx={nx} cy={ny} r="5.5" fill="#f2faff" className="gh-mist"
              style={{ animationDelay: `${(i * 0.37 + k * 0.8) % 2.4}s`, ["--dx" as string]: `${(k - 1) * 12}px` }} />;
          }))}
          <polygon points={pts(P(0, D, 0), P(W, D, 0), P(W, D, WALL), P(W, MID, RIDGE), P(0, MID, RIDGE), P(0, D, WALL))} fill="#ffffff" className="gh-haze" />
        </g>
      )}

      {/* Outside: tank, pump, controller, trees (back to front) */}
      <path d={line(pipe[0], pipe[1])} stroke={pumpOn ? "#3d8fcf" : "#7d8a99"} strokeWidth="3" strokeDasharray={pumpOn ? "6 4" : undefined} className={pumpOn ? "iso-flow" : undefined} />
      <Tank glow={feed} />
      <Box x={13.8} y={3.0} w={0.7} d={0.6} h={0.5} c={{ top: "#e3e9ef", left: "#7f93a8", right: "#62778d" }} />
      <circle cx={P(14.15, 3.6, 0.3)[0]} cy={P(14.15, 3.6, 0.3)[1]} r="2.6" fill={pumpOn ? "#8cd23f" : "#9aa5b2"} className={pumpOn ? "gh-blink" : undefined} />

      {/* GrowNex controller cabinet */}
      <Box x={13.34} y={5.94} w={0.12} d={0.12} h={1.2} c={{ top: "#9aa4b2", left: "#8892a0", right: "#6d7786" }} />
      <Box x={12.95} y={5.7} w={0.9} d={0.45} h={1.0} z={1.1} c={{ top: "#ffffff", left: "#f1f4f7", right: "#cfd6de" }} />
      <g transform={onWall("x", P(13.05, 6.15, 1.95))}>
        <rect width="0.7" height="0.5" rx="0.05" fill="#17251a" />
        <rect x="0.08" y="0.09" width="0.36" height="0.06" fill="#8cd23f" />
        <rect x="0.08" y="0.22" width="0.5" height="0.05" fill="#5bad3f" />
        <rect x="0.08" y="0.33" width="0.28" height="0.05" fill="#5bad3f" />
      </g>
      <path d={line(P(13.4, 5.95, 2.1), antenna)} stroke="#4b5567" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={antenna[0]} cy={antenna[1]} r="2.6" fill="#8cd23f" />
      <Tree x={15.4} y={-0.2} r={9} />
      <Tree x={-0.3} y={8.1} r={11} />
      <Tree x={15.3} y={8.0} r={12} />

      {/* Phone (overview) */}
      {phone && (
        <g>
          <path d={toPhone} fill="none" stroke="#7cc242" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 9.9" className="iso-flow" />
          <circle r="4" fill="#ffffff" stroke="#5bad3f" strokeWidth="2" className="pulse">
            <animateMotion dur="2.6s" repeatCount="indefinite" path={toPhone} />
          </circle>
          <g transform="translate(540 120)" filter="url(#gh-soft)">
            <rect width="92" height="182" rx="18" fill="#2f6b2a" />
            <rect x="3" y="3" width="86" height="176" rx="15" fill="#3e8a35" />
            <rect x="7" y="8" width="78" height="166" rx="12" fill="#ffffff" />
          </g>
          <g transform="translate(540 120)">
            <rect x="33" y="14" width="26" height="7" rx="3.5" fill="#1d2a20" />
            <text x="15" y="38" fontSize="9" fontWeight="700" fill="#17251a">Greenhouse 1</text>
            {[["24°C", "#ffe6b3"], ["68%", "#cfe7f4"], ["41%", "#d9efc8"], ["Good", "#fff2c2"]].map(([v, c], i) => (
              <g key={v} transform={`translate(${15 + (i % 2) * 33} ${46 + Math.floor(i / 2) * 32})`}>
                <rect width="29" height="27" rx="4" fill={c} />
                <text x="14.5" y="17.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#17251a">{v}</text>
              </g>
            ))}
            {["Fans", "Mist", "Water"].map((t, i) => (
              <g key={t} transform={`translate(15 ${116 + i * 17})`}>
                <text y="9" fontSize="8" fill="#5b6b5d">{t}</text>
                <rect x="40" width="22" height="11" rx="5.5" fill={i === 1 ? "#5bad3f" : "#d5dbd2"} />
                <circle cx={i === 1 ? 56.5 : 45.5} cy="5.5" r="4" fill="#ffffff" />
              </g>
            ))}
          </g>
        </g>
      )}

      <Chips chips={SCENES[scene]} />
    </svg>
  );
}

function Tank({ glow }: { glow: boolean }) {
  const [cx, bottom] = P(14.4, 1.5, 0);
  const top = P(14.4, 1.5, 2.2)[1];
  const level = P(14.4, 1.5, 0.8)[1];
  const rx = 0.9 * S * 1.2247;
  const ry = 0.9 * S * 0.7071;
  return (
    <g>
      {glow && <ellipse cx={cx} cy={(top + bottom) / 2} rx={rx + 18} ry={(bottom - top) / 2 + 26} fill="#c4f07a" opacity="0.35" className="gh-blink" />}
      <ellipse cx={cx + 10} cy={bottom + 3} rx={rx} ry={ry} fill="#1f4d12" opacity="0.18" />
      <path d={`M${cx - rx} ${top} V${bottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} V${top}z`} fill="#d7e0e8" />
      <path d={`M${cx - rx} ${level} V${bottom} A${rx} ${ry} 0 0 0 ${cx + rx} ${bottom} V${level} A${rx} ${ry} 0 0 1 ${cx - rx} ${level}z`} fill="url(#gh-water)" opacity="0.75" />
      <path d={`M${cx + rx * 0.35} ${top + 6} V${bottom + ry * 0.7}`} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="#eef3f7" stroke="#c3ccd5" />
    </g>
  );
}
