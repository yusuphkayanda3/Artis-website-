import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { PROJECTS } from '../data/company'
import adundoLogo from '../assets/adundo.png'
import avowalLogo from '../assets/avowal.png'
import { track } from '../lib/api'

/*
 * Preview images: save a screenshot in src/assets named
 * "<project id>-preview.webp" (or .png / .jpg), e.g. adundo-travels-preview.webp.
 * Without a file, a live cropped screenshot of the site is loaded instead
 * (only possible when the project has a url).
 */
const LOCAL = import.meta.glob('../assets/*-preview.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const LOGOS = { 'adundo-travels': adundoLogo, avowal: avowalLogo }

function previewSrc(project) {
  const key = Object.keys(LOCAL).find((path) => path.includes(`/${project.id}-preview.`))
  if (key) return LOCAL[key]
  if (project.url) return `https://image.thum.io/get/width/1400/crop/700/noanimate/${project.url}`
  return null
}

function ProjectCard({ project }) {
  const [failed, setFailed] = useState(false)
  const src = previewSrc(project)
  const linked = Boolean(project.url)

  const className =
    'group block h-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition ' +
    (linked ? 'hover:border-brand/40 hover:shadow-md' : '')

  const body = (
    <>
      <div className="aspect-[21/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
        {!src || failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy to-brand p-4">
            {LOGOS[project.id] ? (
              <div className="rounded-lg bg-white px-4 py-2">
                <img src={LOGOS[project.id]} alt={`${project.name} logo`} className="max-h-10 w-auto" />
              </div>
            ) : (
              <span className="text-lg font-bold text-white">{project.name}</span>
            )}
          </div>
        ) : (
          <img
            src={src}
            alt={`Preview of the ${project.name} website`}
            className={`h-full w-full object-cover object-top transition duration-500 ${
              linked ? 'group-hover:scale-[1.04]' : ''
            }`}
            loading="lazy"
            draggable={false}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <p className="mt-4 text-sm font-semibold text-brand-navy">{project.name}</p>
      <p className="mt-1 text-sm text-slate-600">{project.summary}</p>
      {linked && (
        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
          Visit website
          <ExternalLink size={12} aria-hidden />
        </p>
      )}
    </>
  )

  if (!linked) return <div className={className}>{body}</div>

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('event', { type: 'project_click', label: project.name, section: 'projects' })}
      className={className}
      aria-label={`Visit ${project.name} website (opens in a new tab)`}
    >
      {body}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
          Portfolio
        </p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          Our projects
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-600">
          A look at work we have built. Click a project to open its live website.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
