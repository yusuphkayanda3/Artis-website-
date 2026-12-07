import { useId, useState } from 'react'
import { ChevronDown, Users } from 'lucide-react'
import { STAFF, TEAM } from '../data/company'
import yusuph from '../assets/avatar-yusuph.webp'
import winfrida from '../assets/avatar-winfrida.webp'
import julias from '../assets/avatar-julias.webp'
import twalibu from '../assets/twalibu-sabur.webp'
import neema from '../assets/neema-kayanda.webp'
import bill from '../assets/bill-yusuph.webp'

/* Register staff photos here: key used in company.js -> imported image. */
const PHOTOS = {
  yusuph,
  winfrida,
  julias,
  twalibu,
  neema,
  bill,
}

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function ManagerCard({ member }) {
  const [open, setOpen] = useState(false)
  const bioId = useId()
  const showLevel = member.level && member.level !== 'Director'

  return (
    <article
      id={member.id}
      className="group scroll-mt-28 relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/25 ring-1 ring-white/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-cyan/25"
    >
      {/* banner */}
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-brand-navy via-brand to-brand-cyan">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_120%,rgba(255,255,255,0.35),transparent_45%),radial-gradient(circle_at_90%_-20%,rgba(255,255,255,0.28),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] bg-[size:26px_26px]" />
        {showLevel && (
          <span className="absolute top-4 right-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-brand-navy uppercase shadow-md">
            {member.level}
          </span>
        )}
      </div>

      {/* round portrait */}
      <div className="relative -mt-[88px] flex justify-center">
        <div className="relative">
          <div className="absolute -inset-3 rounded-full bg-brand-cyan/30 blur-xl transition duration-500 group-hover:bg-brand-cyan/50" />
          <div className="relative rounded-full bg-gradient-to-br from-brand-cyan via-white to-brand p-[5px] shadow-2xl shadow-brand-navy/40">
            <div className="rounded-full bg-white p-[4px]">
              <img
                src={PHOTOS[member.photo]}
                alt={`${member.name}, ${member.role}`}
                className="h-40 w-40 rounded-full object-cover object-top transition duration-700 group-hover:scale-[1.04] sm:h-44 sm:w-44"
                loading="lazy"
              />
            </div>
          </div>
          <span className="absolute right-2 bottom-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-brand-cyan shadow-md" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center px-6 pt-5 pb-6 text-center">
        <div className="flex min-h-[2.9rem] items-start justify-center">
          <p className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
            {member.role}
          </p>
        </div>
        <h4 className="mt-1 text-xl font-extrabold text-brand-navy">{member.name}</h4>
        <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand" />

        <p
          id={bioId}
          className={`mt-4 mb-4 text-sm leading-relaxed whitespace-pre-line text-slate-600 ${
            open ? '' : 'line-clamp-4'
          }`}
        >
          {member.bio}
        </p>
        <button
          type="button"
          className="mt-auto inline-flex items-center gap-1.5 rounded-full border border-brand/25 px-4 py-1.5 text-sm font-semibold text-brand transition hover:border-brand hover:bg-brand hover:text-white"
          aria-expanded={open}
          aria-controls={bioId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Show less' : 'Read profile'}
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
      </div>
    </article>
  )
}

function StaffCard({ person }) {
  const photo = person.photo ? PHOTOS[person.photo] : null
  return (
    <article
      id={person.id}
      className="group scroll-mt-28 relative flex w-[calc(50%-0.5rem)] flex-col items-center overflow-hidden rounded-2xl border md:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)] sm:w-[calc(50%-0.625rem)] border-slate-200 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-cyan to-brand transition duration-300 group-hover:scale-x-100" />
      <div className="rounded-full bg-gradient-to-br from-brand-cyan to-brand-navy p-[3px]">
        {photo ? (
          <img
            src={photo}
            alt={`${person.name}, ${person.role}`}
            className="h-24 w-24 rounded-full border-2 border-white object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div
            className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white bg-slate-50 text-2xl font-extrabold tracking-wide text-brand-navy"
            aria-hidden
          >
            {initials(person.name)}
          </div>
        )}
      </div>
      <h4 className="mt-4 text-base font-extrabold text-brand-navy">{person.name}</h4>
      <p className="mt-1 text-sm text-slate-600">{person.role}</p>
      {person.note && <p className="mt-2 text-xs leading-relaxed text-slate-500">{person.note}</p>}
      {person.department && (
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-brand uppercase">
          {person.department}
        </span>
      )}
    </article>
  )
}

export default function Team() {
  return (
    <section id="team" className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,174,255,0.10),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(0,35,102,0.07),transparent_40%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">
            <Users size={14} aria-hidden />
            Our team
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            The people behind ARTIS SYSTEMS
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Experienced leaders who guide the company, and a hands-on team that
            plans, installs and supports your systems.
          </p>
        </div>

        {/* Management */}
        <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-navy via-brand-dark to-[#001a45] p-5 shadow-2xl shadow-brand-navy/25 sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(circle_at_50%_0%,black,transparent_75%)]" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-cyan/25 blur-3xl" />

          <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-cyan uppercase">
                Management
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Leadership you can reach
              </h3>
            </div>
            <p className="max-w-sm text-sm text-white/70">
              Governance, direction and technical quality on every project.
            </p>
          </div>

          <div className="relative mt-8 grid items-stretch gap-6 md:grid-cols-3">
            {TEAM.map((member) => (
              <ManagerCard key={member.id} member={member} />
            ))}
          </div>
        </div>

        {/* Other staff */}
        {STAFF.length > 0 && (
          <div className="mt-16">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
                  Our staff
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                  Specialists who deliver on site
                </h3>
              </div>
              <p className="max-w-sm text-sm text-slate-600">
                Engineers, technicians and support staff who keep your work moving.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-5">
              {STAFF.map((person) => (
                <StaffCard key={person.id} person={person} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}