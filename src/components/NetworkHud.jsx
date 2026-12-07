import { COMPANY } from '../data/company'

const NODES = [
  { id: 'ops', label: 'IT', x: 210, y: 88 },
  { id: 'sec', label: 'SEC', x: 338, y: 168 },
  { id: 'web', label: 'WEB', x: 300, y: 300 },
  { id: 'ict', label: 'ICT', x: 112, y: 300 },
  { id: 'data', label: 'DATA', x: 82, y: 168 },
]

const PATHS = [
  'M210 210 C 210 155, 210 115, 210 88',
  'M210 210 C 265 180, 310 168, 338 168',
  'M210 210 C 248 260, 280 290, 300 300',
  'M210 210 C 172 260, 140 290, 112 300',
  'M210 210 C 155 180, 110 168, 82 168',
  'M210 88 C 270 95, 320 140, 338 168',
  'M338 168 C 345 230, 325 280, 300 300',
  'M112 300 C 90 240, 80 195, 82 168',
]

export default function NetworkHud() {
  return (
    <div className="hud-float relative flex w-[380px] flex-col items-center xl:w-[420px]" aria-hidden="true">
      <div className="relative h-[320px] w-[320px] xl:h-[360px] xl:w-[360px]">
        <div className="hud-glow absolute inset-10 rounded-[42%] bg-brand-cyan/20 blur-3xl" />
        <svg className="relative h-full w-full" viewBox="0 0 420 380" fill="none">
          <defs>
            <linearGradient id="hud-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00aeff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#00aeff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#70d6ff" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="hud-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e8fbff" />
              <stop offset="45%" stopColor="#00aeff" />
              <stop offset="100%" stopColor="#0066cc" />
            </radialGradient>
            <filter id="hud-soft">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <polygon
            points="210,128 278,168 278,248 210,288 142,248 142,168"
            className="stroke-brand-cyan/25"
            strokeWidth="1"
          />

          {PATHS.map((d, index) => (
            <g key={d}>
              <path d={d} stroke="url(#hud-line)" strokeWidth="1.5" />
              <path
                d={d}
                className="hud-flow"
                stroke="#7ddcff"
                strokeWidth="1.7"
                strokeDasharray="10 28"
                strokeLinecap="round"
                style={{ animationDelay: `${index * 0.35}s` }}
              />
            </g>
          ))}

          {PATHS.slice(0, 5).map((d, index) => (
            <circle key={`pkt-${d}`} r="3.4" fill="#e8fbff" filter="url(#hud-soft)">
              <animateMotion
                dur={`${3.6 + index * 0.4}s`}
                repeatCount="indefinite"
                rotate="auto"
                begin={`${index * 0.55}s`}
                path={d}
              />
            </circle>
          ))}

          <g className="hud-breathe" style={{ transformOrigin: '210px 210px' }}>
            <polygon
              points="210,176 244,196 244,236 210,256 176,236 176,196"
              fill="url(#hud-core)"
              filter="url(#hud-soft)"
            />
            <polygon
              points="210,188 232,201 232,227 210,240 188,227 188,201"
              className="stroke-white/80"
              strokeWidth="1"
            />
            <text
              x="210"
              y="216"
              textAnchor="middle"
              className="fill-white"
              style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.18em' }}
            >
              ARTIS
            </text>
          </g>

          {NODES.map((node, index) => (
            <g key={node.id} className="hud-node" style={{ animationDelay: `${index * 0.2}s` }}>
              <circle cx={node.x} cy={node.y} r="16" className="fill-brand-navy/85 stroke-brand-cyan" strokeWidth="1.6" />
              <circle cx={node.x} cy={node.y} r="4.5" className="fill-brand-cyan" />
              <rect
                x={node.x - 32}
                y={node.y + 20}
                width="64"
                height="18"
                rx="4"
                className="fill-brand-navy/90"
              />
              <text
                x={node.x}
                y={node.y + 33}
                textAnchor="middle"
                className="fill-white"
                style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.16em' }}
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-4 grid w-full max-w-[320px] grid-cols-1 gap-2 xl:max-w-[360px]">
        <span className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-cyan/50 bg-brand-navy/90 px-3 py-2 text-center text-[10px] font-bold tracking-wide text-brand-cyan">
          <span className="hud-live h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          {COMPANY.activeProject}
        </span>
      </div>
    </div>
  )
}
