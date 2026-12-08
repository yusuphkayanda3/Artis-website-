import { ArrowRight, Headset, MapPin } from 'lucide-react'
import { COMPANY } from '../data/company'
import heroEngineer from '../assets/artis-hero-engineer.webp'

export default function Hero({ onQuote }) {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#020c2b] text-white">
      {/* Gradient base */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#020c2b_0%,#06204f_32%,#0a47a3_68%,#0b8be0_100%)]" />
      {/* Soft light orbs */}
      <div className="absolute -top-40 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-cyan/20 blur-3xl" />
      <div className="absolute top-1/4 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#2a7dff]/40 blur-3xl" />
      <div className="absolute -bottom-48 left-1/3 -z-10 h-[26rem] w-[26rem] rounded-full bg-brand-cyan/15 blur-3xl" />
      {/* Fine dot texture fading downward */}
      <div className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-12 sm:px-6 lg:min-h-[calc(100svh-10.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-8">
        {/* Copy */}
        <div className="pb-4 lg:pb-28">
          <div className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.22em] text-sky-200 uppercase">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-sky-300" />
            We are ARTIS SYSTEMS LIMITED
          </div>

          <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-[3.9rem]">
            Your systems,
            <br />
            <span className="bg-gradient-to-r from-white via-sky-200 to-brand-cyan bg-clip-text text-transparent">
              under control 24/7
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100/85">{COMPANY.pitch}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onQuote}
              className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 text-sm font-bold text-brand-navy shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-sky-50"
            >
              <Headset size={18} />
              Talk to an Expert
            </button>
            <a
              href="#how-we-work"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              See how we work
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md">
            <span className="hud-live h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="text-sm">
              <span className="block text-[11px] font-semibold tracking-[0.18em] text-sky-200 uppercase">
                Active project
              </span>
              <span className="font-semibold text-white">
                {COMPANY.activeProject.replace(/^Active Projects?:\s*/i, '')}
              </span>
            </span>
          </div>
        </div>

        {/* Portrait in an arch frame */}
        <div className="relative mx-auto h-[400px] w-full max-w-md sm:h-[500px] lg:h-[680px] lg:max-w-none">
          <div className="absolute inset-x-[4%] top-0 bottom-0 rounded-t-[999px] border border-white/10" />
          <div className="absolute inset-x-[10%] top-[5%] bottom-0 rounded-t-[999px] border border-white/25 bg-gradient-to-b from-white/30 via-white/10 to-transparent shadow-[0_0_80px_rgba(0,174,255,0.25)] backdrop-blur-sm" />
          <img
            src={heroEngineer}
            alt="ARTIS engineer in a hard hat wearing the ARTIS SYSTEMS LIMITED shirt"
            className="absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,10,36,0.5)]"
            fetchPriority="high"
            decoding="async"
          />
          
        </div>
      </div>

      {/* Curve into the next section */}
      <svg
        className="absolute inset-x-0 -bottom-px z-10 block h-10 w-full text-white sm:h-14 lg:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 80V40C240 0 480 0 720 24s480 40 720 0v56z" fill="currentColor" />
      </svg>
    </section>
  )
}
