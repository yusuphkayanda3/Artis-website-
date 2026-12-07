/* Line-art IT devices drawn behind the hero engineer. Decorative only. */

function Led({ x, y, on = true }) {
  return <circle cx={x} cy={y} r="2.4" className={on ? 'fill-brand-cyan' : 'fill-white/30'} stroke="none" />
}

function ServerRack() {
  return (
    <g>
      <rect x="0" y="0" width="110" height="215" rx="8" />
      {[14, 74, 134].map((y) => (
        <g key={y}>
          <rect x="12" y={y} width="86" height="48" rx="4" />
          <line x1="22" y1={y + 16} x2="62" y2={y + 16} />
          <line x1="22" y1={y + 30} x2="52" y2={y + 30} />
          <Led x={82} y={y + 14} />
          <Led x={82} y={y + 24} on={y !== 74} />
          <Led x={82} y={y + 34} />
        </g>
      ))}
      <line x1="20" y1="215" x2="20" y2="230" />
      <line x1="90" y1="215" x2="90" y2="230" />
    </g>
  )
}

function Router() {
  return (
    <g>
      <rect x="0" y="40" width="140" height="38" rx="10" />
      <line x1="26" y1="40" x2="10" y2="-14" />
      <line x1="114" y1="40" x2="130" y2="-14" />
      <circle cx="10" cy="-16" r="3" />
      <circle cx="130" cy="-16" r="3" />
      {[24, 40, 56].map((x) => (
        <Led key={x} x={x} y={59} />
      ))}
      <rect x="86" y="53" width="40" height="12" rx="3" />
      <path d="M52 22 q18 -18 36 0" />
      <path d="M42 12 q28 -28 56 0" />
      <path d="M32 2 q38 -38 76 0" />
      <circle cx="70" cy="30" r="2.6" className="fill-brand-cyan" stroke="none" />
    </g>
  )
}

function Camera() {
  return (
    <g>
      <path d="M0 -30 H34 V-6" />
      <rect x="14" y="-4" width="26" height="12" rx="3" />
      <g transform="rotate(14 60 30)">
        <rect x="26" y="14" width="104" height="40" rx="14" />
        <circle cx="118" cy="34" r="14" />
        <circle cx="118" cy="34" r="6" />
        <line x1="40" y1="24" x2="84" y2="24" />
        <Led x={40} y={44} />
      </g>
      <path d="M140 52 L230 120 M140 70 L225 150" strokeDasharray="4 6" className="opacity-60" />
    </g>
  )
}

function Laptop() {
  return (
    <g>
      <rect x="14" y="0" width="172" height="108" rx="8" />
      <rect x="24" y="10" width="152" height="88" rx="4" />
      <polyline points="34,80 64,62 88,70 118,40 146,52 168,26" />
      <circle cx="118" cy="40" r="3" className="fill-brand-cyan" stroke="none" />
      <path d="M0 108 H200 L188 128 H12 Z" />
      <line x1="80" y1="118" x2="120" y2="118" />
    </g>
  )
}

function Phone() {
  return (
    <g>
      <rect x="0" y="0" width="72" height="132" rx="14" />
      <line x1="26" y1="10" x2="46" y2="10" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={12 + c * 17} y={26 + r * 20} width="12" height="12" rx="3" />
        )),
      )}
      <circle cx="36" cy="112" r="6" />
    </g>
  )
}

function Fingerprint() {
  return (
    <g>
      <circle cx="0" cy="0" r="44" />
      <path d="M-24 6 q0 -24 24 -24 q24 0 24 24" />
      <path d="M-16 14 q-4 -28 16 -28 q20 0 16 28" />
      <path d="M-8 22 q-4 -24 8 -24 q12 0 8 24" />
      <path d="M0 -4 v26" />
      <path d="M-30 -2 q4 -30 30 -30 q26 0 30 30" />
    </g>
  )
}

function Cloud() {
  return (
    <g>
      <path d="M20 70 q-20 0 -20 -20 q0 -18 20 -20 q6 -26 34 -26 q24 0 32 20 q26 -2 26 22 q0 24 -26 24 Z" />
      <path d="M62 56 V30 M50 40 L62 28 L74 40" />
    </g>
  )
}

function Shield() {
  return (
    <g>
      <path d="M0 -40 L38 -26 V6 Q38 34 0 48 Q-38 34 -38 6 V-26 Z" />
      <rect x="-12" y="-4" width="24" height="18" rx="3" />
      <path d="M-7 -4 v-7 a7 7 0 0 1 14 0 v7" />
    </g>
  )
}

function Switch() {
  return (
    <g>
      <rect x="0" y="0" width="170" height="34" rx="6" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={12 + i * 18} y="10" width="12" height="14" rx="2" />
      ))}
    </g>
  )
}

const LINKS = [
  'M205 228 C 280 240, 330 280, 390 300',
  'M205 120 C 260 80, 330 60, 392 70',
  'M255 520 C 320 470, 360 420, 420 380',
  'M392 70 C 520 40, 640 70, 760 110',
  'M420 380 C 560 340, 700 380, 820 360',
  'M390 300 C 470 250, 560 230, 620 250',
  'M760 110 C 840 160, 850 220, 830 270',
]

const NODES = [
  [205, 228],
  [205, 120],
  [255, 520],
  [392, 70],
  [420, 380],
  [390, 300],
  [760, 110],
  [830, 270],
  [820, 360],
]

export default function HeroDevices({ className = '' }) {
  return (
    <svg
      viewBox="0 0 900 700"
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMid meet"
    >
      <defs>
        <radialGradient id="hd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00aeff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00aeff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="620" cy="360" r="330" fill="url(#hd-glow)" />

      {/* circuit-style connection lines */}
      <g stroke="#00aeff" strokeWidth="1.2" opacity="0.5">
        {LINKS.map((d) => (
          <path key={d} d={d} strokeDasharray="3 7" />
        ))}
      </g>
      <g stroke="#7ddcff" strokeWidth="1.6" opacity="0.8">
        {LINKS.map((d) => (
          <path key={`f-${d}`} d={d} strokeDasharray="14 146" className="hud-flow" />
        ))}
      </g>
      <g>
        {NODES.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="9" fill="#00aeff" opacity="0.18" />
            <circle cx={x} cy={y} r="3.5" fill="#7ddcff" />
          </g>
        ))}
      </g>

      {/* devices */}
      <g
        stroke="#38c4ff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="[&_rect]:fill-brand-navy/40"
      >
        <g transform="translate(160 90)" opacity="0.9"><ServerRack /></g>
        <g transform="translate(290 20) scale(0.9)" opacity="0.85"><Cloud /></g>
        <g transform="translate(190 480)" opacity="0.9"><Laptop /></g>
        <g transform="translate(300 310) scale(0.85)" opacity="0.8"><Fingerprint /></g>
        <g transform="translate(560 560) scale(0.9)" opacity="0.6"><Switch /></g>
        <g transform="translate(700 70)" opacity="0.9"><Camera /></g>
        <g transform="translate(790 330) scale(0.9)" opacity="0.8"><Phone /></g>
        <g transform="translate(340 400) scale(0.8)" opacity="0.8"><Router /></g>
        <g transform="translate(838 250) scale(0.8)" opacity="0.85"><Shield /></g>
      </g>
    </svg>
  )
}
