import { Mail, MapPin } from 'lucide-react'
import { COMPANY } from '../data/company'

export default function TopBar({ onOpenMap }) {
  return (
    <div className="bg-gradient-to-r from-[#000a24] via-brand-navy to-brand-dark text-white text-[12px] tracking-wide">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center gap-1.5 font-medium text-white/90 underline-offset-2 transition hover:text-white hover:underline"
        >
          <MapPin size={13} className="text-brand-cyan" />
          {COMPANY.address}
        </button>
        <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-1.5 text-white/80 hover:text-white">
          <Mail size={13} className="text-brand-cyan" />
          {COMPANY.email}
        </a>
      </div>
    </div>
  )
}
