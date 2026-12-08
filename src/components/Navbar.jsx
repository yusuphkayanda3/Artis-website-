import { useEffect, useState } from 'react'
import { ChevronDown, Menu, MessageSquareText, X } from 'lucide-react'
import { SERVICES } from '../data/company'
import Logo from './Logo'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'How we work', href: '#how-we-work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services', menu: 'services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onQuote }) {
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      const ids = ['home', 'how-we-work', 'about', 'services', 'projects', 'contact']
      let current = '#home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = `#${id}`
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setOpen(false)
    setOpenMenu(null)
    setActive(href)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="#home" className="min-w-0 shrink-0" onClick={() => go('#home')}>
          <Logo className="h-11 w-auto max-w-[210px] sm:h-14 sm:max-w-[280px] lg:h-16 lg:max-w-[320px]" on="light" />
        </a>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {LINKS.map((link) =>
            link.menu ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(link.menu)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <a
                  href={link.href}
                  className={`inline-flex items-center gap-1 pb-1 text-[13px] font-semibold tracking-wide ${
                    active === link.href
                      ? 'border-b-2 border-brand text-black'
                      : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  {link.label}
                  <ChevronDown size={14} />
                </a>
                {openMenu === 'services' && link.menu === 'services' && (
                  <div className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-3">
                    <div className="grid grid-cols-2 gap-2 rounded-xl border border-black/8 bg-white p-4 shadow-xl">
                      {SERVICES.map((service) => (
                        <a
                          key={service.id}
                          href={`#${service.id}`}
                          onClick={() => go('#services')}
                          className="rounded-lg px-3 py-2.5 text-left hover:bg-neutral-50"
                        >
                          <p className="text-[13px] font-semibold text-neutral-900">
                            {service.title}
                          </p>
                          <p className="mt-0.5 text-[12px] text-neutral-500">
                            {service.summary}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={() => go(link.href)}
                className={`pb-1 text-[13px] font-semibold tracking-wide ${
                  active === link.href
                    ? 'border-b-2 border-brand text-black'
                    : 'text-neutral-700 hover:text-black'
                }`}
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onQuote}
            className="btn-brand inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-bold tracking-wide text-white uppercase shadow-sm transition hover:brightness-110 sm:px-5"
          >
            <MessageSquareText size={15} />
            Get a Quote
          </button>
          <button
            type="button"
            className="rounded-md p-2 text-neutral-800 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <div key={link.label}>
                <a
                  href={link.href}
                  onClick={() => go(link.href)}
                  className="text-sm font-semibold text-neutral-800"
                >
                  {link.label}
                </a>
              </div>
            ))}
            <div className="mt-1 grid gap-2 border-t border-black/5 pt-3">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  onClick={() => go('#services')}
                  className="text-sm text-neutral-600"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
