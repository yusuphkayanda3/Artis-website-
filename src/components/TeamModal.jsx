import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { STAFF, TEAM } from '../data/company'
import { PHOTOS } from '../data/photos'

const BOARD = TEAM.filter((member) => member.group === 'directors')
const MANAGEMENT = [...TEAM.filter((member) => member.group !== 'directors'), ...STAFF]

const TABS = [
  { id: 'board', label: 'Board of Directors', people: BOARD },
  { id: 'management', label: 'Senior Management', people: MANAGEMENT },
]

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function Portrait({ person, className }) {
  const photo = person.photo ? PHOTOS[person.photo] : null
  if (photo) {
    return (
      <img
        src={photo}
        alt={`${person.name}, ${person.role}`}
        className={`${className} object-cover object-top`}
      />
    )
  }
  return (
    <div
      className={`${className} flex items-center justify-center bg-slate-100 text-5xl font-extrabold text-brand-navy`}
      aria-hidden
    >
      {initials(person.name)}
    </div>
  )
}

function ProfileDialog({ person, onClose }) {
  const subtitle = [person.role, person.department].filter(Boolean).join(' · ')
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${person.name} profile`}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row"
        onClick={(event) => event.stopPropagation()}
      >
        <Portrait
          person={person}
          className="h-64 w-full shrink-0 md:h-auto md:min-h-[420px] md:w-[42%]"
        />
        <div className="relative flex-1 overflow-y-auto p-6 sm:p-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-4 right-4 rounded-full p-2 text-neutral-900 transition hover:bg-slate-100"
          >
            <X size={28} />
          </button>
          <h3 className="pr-10 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            {person.name}
          </h3>
          <p className="mt-1 text-lg text-neutral-900">{subtitle}</p>
          {person.bio && (
            <p className="mt-8 text-base leading-relaxed whitespace-pre-line text-neutral-800 sm:text-lg">
              {person.bio}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function TeamModal({ open, onClose }) {
  const [tab, setTab] = useState('board')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!open) {
      setSelected(null)
      setTab('board')
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (selected) setSelected(null)
      else onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, selected, onClose])

  if (!open) return null

  const current = TABS.find((item) => item.id === tab)

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/60 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Meet the team"
        className="relative my-auto w-full max-w-6xl rounded-3xl bg-neutral-100 px-5 pt-8 pb-10 shadow-2xl sm:px-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close team"
          className="absolute top-4 right-4 rounded-full p-2 text-neutral-900 transition hover:bg-white"
        >
          <X size={28} />
        </button>

        <div role="tablist" className="mx-auto flex max-w-fit border-b-2 border-neutral-300">
          {TABS.map((item) => {
            const active = item.id === tab
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`-mb-0.5 border-b-2 px-4 py-3 text-base font-medium transition sm:px-8 sm:text-lg ${
                  active
                    ? 'border-brand text-brand'
                    : 'border-transparent text-neutral-900 hover:text-brand'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <h2 className="mt-10 text-3xl font-extrabold text-neutral-900">
          {tab === 'board' ? 'Board of Directors' : 'Senior Management'}
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {current.people.map((person) => (
            <article key={person.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
              <Portrait person={person} className="aspect-[4/5] w-full" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold text-neutral-900">{person.name}</h3>
                <p className="mt-1 text-neutral-800">{person.role}</p>
                <button
                  type="button"
                  onClick={() => setSelected(person)}
                  className="mt-auto inline-flex items-center gap-2 pt-5 font-medium text-brand transition hover:text-brand-dark"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                    <ArrowRight size={14} />
                  </span>
                  View Profile
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProfileDialog person={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
