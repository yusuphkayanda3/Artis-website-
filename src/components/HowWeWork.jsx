import { ClipboardList, Headset, Wrench } from 'lucide-react'

const STEPS = [
  {
    title: 'We learn business needs',
    text: 'We start with your needs: what is already working, what keeps failing, and how your people actually use the systems.',
    icon: ClipboardList,
  },
  {
    title: 'We plan, then we solve',
    text: 'You get a clear plan before tools go in. Work is explained in plain language.',
    icon: Wrench,
  },
  {
    title: 'We stay reachable',
    text: 'After handover we remain available by phone, WhatsApp, email, and the website chat so the setup does not become your problem alone.',
    icon: Headset,
  },
]

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
          How we work
        </p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          A simple path from first visit to ongoing support
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-600">
          Artis Systems Limited does not drop a tool and disappear. The same local team that
          assesses the site is the team you can call afterwards.
        </p>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <step.icon size={22} />
              </span>
              <p className="mt-5 text-[11px] font-bold tracking-[0.18em] text-brand uppercase">
                Step {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 text-xl font-extrabold text-brand-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
