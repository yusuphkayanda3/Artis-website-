import { Handshake } from 'lucide-react'
import { CLIENTS } from '../data/company'
import elyonLogo from '../assets/client.png'
import adundoLogo from '../assets/adundo.png'
import avowalLogo from '../assets/avowal.png'

const LOGOS = {
  'elyon-holdings': elyonLogo,
  'adundo-travels': adundoLogo,
  avowal: avowalLogo,
}

/** Repeat logos within each marquee half so the row is wider than the viewport. */
function segmentClients(clients, minItems = 10) {
  const repeats = Math.max(2, Math.ceil(minItems / clients.length))
  return Array.from({ length: repeats }, () => clients).flat()
}

function ClientLogo({ client }) {
  return (
    <figure className="group flex shrink-0 flex-col items-center gap-2">
      <div className="flex h-11 w-28 items-center justify-center rounded-xl border border-slate-200/90 bg-white/95 px-3 shadow-sm transition duration-300 group-hover:border-brand/25 group-hover:shadow-md sm:h-12 sm:w-32">
        <img
          src={LOGOS[client.id]}
          alt={`${client.name} logo`}
          className="max-h-7 max-w-[96px] object-contain opacity-85 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-8 sm:max-w-[108px]"
          loading="lazy"
        />
      </div>
      <figcaption className="max-w-[7.5rem] truncate text-center text-[10px] font-semibold tracking-wide text-slate-500 sm:max-w-[8.5rem] sm:text-[11px]">
        {client.name}
      </figcaption>
    </figure>
  )
}

function LogoSegment({ clients, ariaHidden = false }) {
  return (
    <div className="clients-marquee-segment" aria-hidden={ariaHidden || undefined}>
      <ul className="flex items-start gap-8 sm:gap-10 px-4">
        {clients.map((client, index) => (
          <li key={`${client.id}-${index}`} className="shrink-0">
            <ClientLogo client={client} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function MarqueeStrip({ clients }) {
  const segment = segmentClients(clients)
  const duration = Math.max(24, segment.length * 4)

  return (
    <div className="clients-marquee-viewport" aria-label="Client organisations">
      <div
        className="clients-marquee-track"
        style={{ '--clients-marquee-duration': `${duration}s` }}
      >
        <LogoSegment clients={segment} />
        <LogoSegment clients={segment} ariaHidden />
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <section id="clients" className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(0,174,255,0.14),transparent_40%),radial-gradient(circle_at_80%_100%,rgba(0,35,102,0.1),transparent_42%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(148 163 184 / 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-brand uppercase shadow-sm backdrop-blur-sm">
            <Handshake size={14} aria-hidden />
            Our clients
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            Organisations that already work with ARTIS
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            We support businesses that want a local partner they can reach, not a
            distant vendor they never see again.
          </p>
        </div>

        <div className="relative mt-12 sm:mt-14">
          <MarqueeStrip clients={CLIENTS} />
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-sm text-slate-500">
          Ask us for references in your
          sector.
        </p>

        <ul className="sr-only">
          {CLIENTS.map((client) => (
            <li key={client.id}>{client.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
