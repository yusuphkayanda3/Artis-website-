import { COMPANY, SERVICES, mapOpenUrl } from '../data/company'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-brand-navy py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <div>
            <Logo className="h-16 w-auto max-w-[280px] sm:h-20 sm:max-w-[320px]" on="dark" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{COMPANY.pitch}</p>
          <p className="mt-3 text-sm text-white/60">
            <a href={mapOpenUrl()} target="_blank" rel="noreferrer" className="hover:text-white">
              {COMPANY.address}
            </a>
            <br />
            {COMPANY.operations}
            <br />
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
              {COMPANY.email}
            </a>
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide uppercase">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className="hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide uppercase">On this site</p>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>
              <a href="#home" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#how-we-work" className="hover:text-white">
                How we work
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-xs text-neutral-500 sm:px-6">
        © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
      </div>
    </footer>
  )
}
