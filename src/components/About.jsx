import { ClipboardCheck, Clock, MapPin, Users } from 'lucide-react'
import Logo from './Logo'

const PILLARS = [
  {
    title: 'Local and accountable',
    text: 'Clients reach a real team that knows the site, not a distant call centre — from the Sukari office in Dar es Salaam and our work in Mchamvi, Zanzibar.',
    icon: MapPin,
  },
  {
    title: 'Plan before we install',
    text: 'Every engagement starts with the place itself: what is already there, what is failing, and what the organisation actually needs to run well.',
    icon: ClipboardCheck,
  },
  {
    title: 'Stay after go-live',
    text: 'Systems only help if someone is still available when they slow down. ARTIS remains on hand for support, checks, and improvements.',
    icon: Clock,
  },
  {
    title: 'People first',
    text: 'We explain the work in plain language, train the people who will use the setup, and keep communication open from quote to handover.',
    icon: Users,
  },
]

export default function About() {
  return (
    <section id="about" className="bg-brand-navy py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
        <div>
          <div className="mb-6">
            <Logo className="h-20 w-auto max-w-[320px] sm:h-24 sm:max-w-[400px]" on="dark" />
          </div>
          <p className="text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
            About
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Built for businesses that need smart IT, Innovations and control
          </h2>
          <p className="mt-5 max-w-xl text-neutral-300 leading-relaxed">
            ARTIS SYSTEMS LIMITED is your technology partner that listens to
            your needs, explains the work clearly, solves and stays. We work with
            organisations whose operations depend on reliable computers,
            connections, and protection — and who need a partner that can both plan
            the work and stand behind it.
          </p>
          <p className="mt-4 max-w-xl text-neutral-300 leading-relaxed">
            Our approach is practical. We visit the site, understand how people
            actually work, then design a setup that is clear to run. That is how we
            turn a messy or incomplete environment into something the team can trust
            every day.
          </p>
        </div>

        <ul className="space-y-3">
          {PILLARS.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/20 text-brand-cyan">
                <item.icon size={18} />
              </span>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-400">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
