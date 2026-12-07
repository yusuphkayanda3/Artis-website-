import { ArrowRight, Headset } from 'lucide-react'
import { COMPANY } from '../data/company'
import HeroDevices from './HeroDevices'
import heroEngineer from '../assets/artis-hero-engineer.webp'

export default function Hero({ onQuote }) {
  return (
    <section id="home" className="relative min-h-[calc(100svh-10.5rem)] overflow-hidden">
      {/* Background: deep navy with soft glow and a faint tech grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#001133] via-brand-navy to-brand-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(0,174,255,0.35),transparent_45%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(circle_at_70%_50%,black,transparent_75%)]" />

      {/* IT devices drawn behind the engineer */}
      <HeroDevices className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none opacity-40 sm:opacity-70 lg:opacity-100" />

      {/* Engineer cutout, anchored to the bottom right */}
      <img
        src={heroEngineer}
        alt="ARTIS engineer in a hard hat wearing the ARTIS SYSTEMS LIMITED shirt"
        className="pointer-events-none absolute bottom-0 right-[-12%] h-[68%] w-auto max-w-none object-contain object-bottom opacity-35 drop-shadow-[0_0_40px_rgba(0,174,255,0.25)] sm:right-[-4%] sm:h-[82%] sm:opacity-70 lg:right-[2%] lg:h-[94%] lg:opacity-100 2xl:right-[8%]"
        fetchPriority="high"
        decoding="async"
      />
      {/* Keeps the headline readable on the left */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/40 via-45% to-transparent lg:from-brand-navy/70 lg:via-transparent lg:via-55%" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-navy/60 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-10.5rem)] max-w-7xl items-center px-4 py-10 sm:px-6 lg:py-12">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-cyan/50 bg-brand-navy/40 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-brand-cyan uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00aeff]" />
            We are ARTIS SYSTEMS LIMITED
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your systems,
            <br />
            under control <span className="text-brand-cyan">24/7</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg">
            {COMPANY.pitch}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onQuote}
              className="btn-brand inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-bold tracking-wide text-white uppercase transition hover:brightness-110"
            >
              <Headset size={18} />
              Talk to an Expert
            </button>
            <a
              href="#how-we-work"
              className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3.5 text-[13px] font-bold tracking-wide text-white uppercase transition hover:bg-white/10"
            >
              See how we work
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-navy/50 px-3 py-1.5 text-[11px] font-bold tracking-wide text-brand-cyan">
              <span className="hud-live h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {COMPANY.activeProject}
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
