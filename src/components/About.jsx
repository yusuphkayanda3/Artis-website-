import { ArrowRight } from 'lucide-react'
import leadership from '../assets/about-leadership.webp'

export default function About({ onMeetTeam }) {
  return (
    <section id="about" className="bg-neutral-100 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-3xl shadow-sm">
          <img
            src={leadership}
            alt="A smiling ARTIS team member holding a laptop in a bright modern office"
            className="aspect-[4/3] w-full object-cover object-top"
            loading="lazy"
          />
        </div>

        <div>
          <p className="text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
            About
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
            Built for businesses that need smart IT, innovation and Digital transformation.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-900">
            ARTIS SYSTEMS LIMITED is your technology partner that listens to
            your needs, explains the work clearly, solves and stays. We visit
            the site, understand how people actually work, then design a setup
            that is clear to run and that the team can trust every day.
          </p>
          <button
            type="button"
            onClick={onMeetTeam}
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand px-6 py-4 text-base font-medium text-white transition hover:bg-brand-dark"
          >
            Meet The Team
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
