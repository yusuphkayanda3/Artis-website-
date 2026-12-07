import {
  ArrowRight,
  Bot,
  Camera,
  Check,
  Cpu,
  Fingerprint,
  Globe,
  Headset,
  Network,
  Server,
  Shield,
  Smartphone,
  Wifi,
  Workflow,
} from 'lucide-react'
import { SERVICES } from '../data/company'

const CARD = {
  'managed-it': {
    Icon: Server,
    accent: 'from-brand-cyan to-brand',
    marks: [Headset, Server, Cpu],
  },
  'security-systems': {
    Icon: Shield,
    accent: 'from-brand to-brand-navy',
    marks: [Camera, Fingerprint, Shield],
  },
  'it-solutions': {
    Icon: Cpu,
    accent: 'from-brand-navy to-brand',
    marks: [Cpu, Server, Globe],
  },
  'web-mobile': {
    Icon: Smartphone,
    accent: 'from-brand-cyan to-brand-navy',
    marks: [Globe, Smartphone, Cpu],
  },
  networking: {
    Icon: Network,
    accent: 'from-brand to-brand-cyan',
    marks: [Wifi, Network, Server],
  },
  'ai-automation': {
    Icon: Bot,
    accent: 'from-brand-cyan to-brand',
    marks: [Bot, Workflow, Cpu],
  },
}

export default function Services({ onQuote }) {
  return (
    <section id="services" className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,174,255,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(0,45,98,0.08),transparent_36%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
          Our Expertise
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          What we can put in place for you
        </h2>
        <p className="mt-3 max-w-2xl text-neutral-600">
          Choose the work you need. Each request can go by quote form, WhatsApp, or
          email.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-6">
          {SERVICES.map((service, index) => {
            const meta = CARD[service.id]
            const Icon = meta.Icon
            return (
              <article
                key={service.id}
                id={service.id}
                className={`group relative scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg xl:col-span-2`}
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${meta.accent}`} />
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.accent} text-white shadow-md`}
                  >
                    <Icon size={26} />
                  </div>
                  <span className="text-xs font-bold tracking-[0.16em] text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-brand-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                <div className="mt-5 flex gap-2">
                  {meta.marks.map((Mark, markIndex) => (
                    <span
                      key={markIndex}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-brand"
                    >
                      <Mark size={16} />
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2">
                  {service.details.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check size={15} className="text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onQuote(service.title)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition group-hover:gap-3"
                >
                  Request this service
                  <ArrowRight size={15} />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
