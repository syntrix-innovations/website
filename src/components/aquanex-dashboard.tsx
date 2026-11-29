// AquaNex on a laptop and a phone, drawn in SVG so it stays sharp at any size.
// Same palette as the isometric scenes. Shows only what the product does: water levels,
// field status, alerts, unit status and season history.

const ink = "#17251a";
const sub = "#5b6b5d";
const line = "#dfe6d6";

// Fields traced over the aerial photo (photo pixels, 620×372). F3 is the dry one.
const FIELDS = [
  { pts: "14,5 152,6 158,205 12,200", at: [84, 110] },
  { pts: "158,9 345,13 362,58 162,46", at: [258, 32] },
  { pts: "372,16 598,40 600,104 384,92", at: [488, 62], dry: true },
  { pts: "4,212 154,214 160,372 0,372", at: [80, 296] },
  { pts: "176,54 364,64 392,262 172,232", at: [278, 150] },
  { pts: "382,98 556,114 580,298 410,284", at: [482, 196] },
  { pts: "172,240 384,268 366,372 170,372", at: [272, 318] },
  { pts: "396,292 584,306 572,372 392,372", at: [486, 340] },
  { pts: "560,152 620,124 620,372 594,372", at: [600, 250] },
];
// Season water level: flood, let it dry, re-flood (AWD saw-tooth). Depth below the top of the chart: bigger = drier.
const SEASON = [8, 14, 24, 34, 44, 10, 18, 28, 38, 46, 12, 20, 30, 40, 50, 14, 24, 36, 48];

function Card({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="8" fill="#ffffff" stroke={line} />
      {children}
    </g>
  );
}

export function AquaNexDashboard() {
  const chart = { x: 222, y: 252, w: 360, h: 52 };
  const step = chart.w / (SEASON.length - 1);
  const pts = SEASON.map((v, i) => `${(chart.x + i * step).toFixed(1)},${(chart.y + v).toFixed(1)}`);
  const safeY = chart.y + 44;

  return (
    <svg viewBox="0 0 660 450" className="h-auto w-full" role="img"
      aria-label="The AquaNex dashboard on a laptop shows a map of nine fields, the water level, how many fields are fine and a season history. The phone shows an alert that Field 3 is low on water.">
      <defs>
        <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ef" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8fd0ef" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="dash-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6eaee" />
          <stop offset="1" stopColor="#a7b2be" />
        </linearGradient>
        <filter id="dash-soft" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000000" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Laptop */}
      <g filter="url(#dash-soft)">
        <rect x="118" y="14" width="520" height="326" rx="16" fill="#1d2a20" />
        <path d="M96 340 H658 L646 354 Q644 358 636 358 H118 Q110 358 108 354 Z" fill="url(#dash-base)" />
      </g>
      <rect x="338" y="340" width="80" height="6" rx="3" fill="#a7b2be" />
      <rect x="130" y="26" width="496" height="302" rx="6" fill="#f6fbf1" />

      {/* Top bar */}
      <rect x="130" y="26" width="496" height="30" rx="6" fill="#ffffff" />
      <path d="M130 56 H626" stroke={line} />
      <path d="M146 35 c3 4 5 7 5 9 a5 5 0 0 1 -10 0 c0 -2 2 -5 5 -9z" fill="#4b9bcc" />
      <text x="158" y="46" fontSize="13" fontWeight="700" fill={ink}>Aqua<tspan fill="#5bad3f">Nex</tspan></text>
      <circle cx="506" cy="41" r="3" fill="#5bad3f" className="gh-blink" />
      <text x="514" y="44" fontSize="8.5" fill={sub}>Live · updated now</text>
      <circle cx="610" cy="41" r="8" fill="#d9efc8" />
      <text x="610" y="44.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e5514">KA</text>

      {/* Sidebar */}
      <rect x="130" y="56" width="78" height="272" fill="#ffffff" />
      <path d="M208 56 V328" stroke={line} />
      {["Overview", "Fields", "Alerts", "History"].map((t, i) => (
        <g key={t} transform={`translate(138 ${70 + i * 24})`}>
          {i === 0 && <rect x="-2" y="-4" width="66" height="20" rx="6" fill="#d9efc8" />}
          <circle cx="7" cy="6" r="3" fill={i === 0 ? "#5bad3f" : "#c3ccd5"} />
          <text x="15" y="9.5" fontSize="9" fontWeight={i === 0 ? 700 : 500} fill={i === 0 ? "#1e5514" : sub}>{t}</text>
          {t === "Alerts" && <g><circle cx="58" cy="6" r="5.5" fill="#f5a524" /><text x="58" y="9" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff">1</text></g>}
        </g>
      ))}

      {/* Field map */}
      <Card x={218} y={66} w={240} h={168}>
        <text x="12" y="18" fontSize="9.5" fontWeight="700" fill={ink}>Field map</text>
        <text x="228" y="18" textAnchor="end" fontSize="8" fill={sub}>9 fields</text>
        {/* Real aerial photo (CC0, Artem Beliaikin, Wikimedia Commons) with the fields traced over it */}
        <clipPath id="dash-map"><rect x="10" y="26" width="220" height="132" rx="6" /></clipPath>
        <g clipPath="url(#dash-map)">
          <image href="/images/paddy-aerial.jpg" x="10" y="26" width="220" height="132" preserveAspectRatio="xMidYMid slice" />
          <rect x="10" y="26" width="220" height="132" fill="#0b2a10" opacity="0.12" />
          <g transform={`translate(10 26) scale(${220 / 620})`}>
            {FIELDS.map((f, i) => (
              <polygon key={i} points={f.pts} fill={f.dry ? "#f5a524" : "#c4f07a"} fillOpacity={f.dry ? 0.38 : 0.16}
                stroke={f.dry ? "#f9b000" : "#ffffff"} strokeWidth={f.dry ? 2 : 1.4} strokeOpacity="0.95" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          {FIELDS.map((f, i) => {
            const [cx, cy] = f.at.map((v, k) => (k ? 26 : 10) + v * (220 / 620));
            const ly = cy - 15 < 28 ? cy + 6 : cy - 15; // label under the marker near the top edge
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={f.dry ? 9 : 6} fill={f.dry ? "#f5a524" : "#ffffff"} opacity={f.dry ? 0.35 : 0.45} className={f.dry ? "gh-blink" : undefined} />
                <circle cx={cx} cy={cy} r="3.2" fill={f.dry ? "#f5a524" : "#3e8a35"} stroke="#ffffff" strokeWidth="1.2" />
                <rect x={cx - 8} y={ly} width="16" height="9" rx="4.5" fill="#ffffff" opacity="0.92" />
                <text x={cx} y={ly + 6.5} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={f.dry ? "#a9603a" : "#1e5514"}>F{i + 1}</text>
              </g>
            );
          })}
        </g>
      </Card>

      {/* Stat cards */}
      <Card x={466} y={66} w={150} h={66}>
        <text x="12" y="18" fontSize="8.5" fill={sub}>Water level · Field 1</text>
        <path d="M17 26 c3 4 5 7 5 9 a5 5 0 0 1 -10 0 c0 -2 2 -5 5 -9z" fill="#4b9bcc" />
        <text x="28" y="40" fontSize="16" fontWeight="700" fill={ink}>12.5 cm</text>
        <path d="M12 54 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#4b9bcc" strokeWidth="1.6" fill="none" />
      </Card>
      <Card x={466} y={140} w={72} h={94}>
        <text x="10" y="18" fontSize="8.5" fill={sub}>Fields OK</text>
        <text x="10" y="44" fontSize="18" fontWeight="700" fill={ink}>8<tspan fontSize="11" fill={sub}> / 9</tspan></text>
        <rect x="10" y="58" width="52" height="6" rx="3" fill="#e6eaee" />
        <rect x="10" y="58" width="46" height="6" rx="3" fill="#5bad3f" />
        <text x="10" y="82" fontSize="7.5" fill="#a9603a">1 needs water</text>
      </Card>
      <Card x={544} y={140} w={72} h={94}>
        <text x="10" y="18" fontSize="8.5" fill={sub}>Units</text>
        <text x="10" y="44" fontSize="18" fontWeight="700" fill={ink}>9<tspan fontSize="11" fill={sub}> / 9</tspan></text>
        <circle cx="14" cy="61" r="3" fill="#5bad3f" />
        <text x="21" y="64" fontSize="7.5" fill={sub}>All online</text>
        <circle cx="14" cy="77" r="3" fill="#f9b000" />
        <text x="21" y="80" fontSize="7.5" fill={sub}>Charging</text>
      </Card>

      {/* Season history */}
      <Card x={218} y={242} w={398} h={78}>
        <text x="12" y="16" fontSize="9.5" fontWeight="700" fill={ink}>Water level this season</text>
        <circle cx="300" cy="12" r="3" fill="#4b9bcc" /><text x="306" y="15" fontSize="7.5" fill={sub}>Level</text>
        <path d="M338 12 h10" stroke="#f5a524" strokeWidth="1.5" strokeDasharray="3 2" /><text x="352" y="15" fontSize="7.5" fill={sub}>Safe level</text>
      </Card>
      <path d={`M${chart.x} ${safeY} H${chart.x + chart.w}`} stroke="#f5a524" strokeWidth="1.2" strokeDasharray="4 3" />
      <polygon points={`${chart.x},${chart.y + 56} ${pts.join(" ")} ${chart.x + chart.w},${chart.y + 56}`} fill="url(#dash-area)" />
      <polyline points={pts.join(" ")} fill="none" stroke="#4b9bcc" strokeWidth="2" strokeLinejoin="round" className="trace-draw" pathLength={1} />

      <g transform="translate(0 60)">
      {/* Phone */}
      <g filter="url(#dash-soft)">
        <rect x="14" y="96" width="140" height="282" rx="24" fill="#2f6b2a" />
        <rect x="18" y="100" width="132" height="274" rx="21" fill="#3e8a35" />
      </g>
      <rect x="24" y="106" width="120" height="262" rx="17" fill="#ffffff" />
      <rect x="68" y="113" width="32" height="8" rx="4" fill="#1d2a20" />
      <text x="34" y="140" fontSize="11" fontWeight="700" fill={ink}>Aqua<tspan fill="#5bad3f">Nex</tspan></text>
      <text x="134" y="140" textAnchor="end" fontSize="7.5" fill={sub}>9 fields</text>

      {/* alert */}
      <g>
        <rect x="32" y="150" width="104" height="42" rx="9" fill="#fff2c2" stroke="#ffe6b3" />
        <circle cx="44" cy="163" r="4" fill="#f5a524" className="gh-blink" />
        <text x="52" y="166" fontSize="8.5" fontWeight="700" fill={ink}>Field 3 · Low water</text>
        <text x="40" y="182" fontSize="7.5" fill="#7a5b3a">Time to irrigate</text>
      </g>

      {/* level gauge */}
      <circle cx="84" cy="240" r="34" fill="none" stroke="#e6eaee" strokeWidth="8" />
      <circle cx="84" cy="240" r="34" fill="none" stroke="#5bad3f" strokeWidth="8" strokeLinecap="round" strokeDasharray="160 214" transform="rotate(-90 84 240)" />
      <text x="84" y="240" textAnchor="middle" fontSize="15" fontWeight="700" fill={ink}>12.5</text>
      <text x="84" y="252" textAnchor="middle" fontSize="7.5" fill={sub}>cm · Field 1</text>

      {/* field list */}
      {[["Field 1", "Good", "#5bad3f"], ["Field 2", "Good", "#5bad3f"], ["Field 3", "Low", "#f5a524"], ["Field 4", "Good", "#5bad3f"]].map(([n, st, c], i) => (
        <g key={n} transform={`translate(32 ${288 + i * 18})`}>
          <rect width="104" height="14" rx="4" fill={i === 2 ? "#fff8e1" : "#f6fbf1"} />
          <circle cx="8" cy="7" r="2.8" fill={c} />
          <text x="15" y="10" fontSize="7.5" fill={ink}>{n}</text>
          <text x="98" y="10" textAnchor="end" fontSize="7.5" fontWeight="700" fill={c}>{st}</text>
        </g>
      ))}
      </g>
    </svg>
  );
}
