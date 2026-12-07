import { useEffect } from 'react'
import { ExternalLink, MapPin, X } from 'lucide-react'
import { COMPANY, mapEmbedUrl, mapOpenUrl } from '../data/company'

export default function MapModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand uppercase">
              <MapPin size={14} />
              Location
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-brand-navy">{COMPANY.name}</h2>
            <p className="mt-0.5 text-sm text-slate-600">{COMPANY.address}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:text-brand-navy"
            aria-label="Close map"
          >
            <X size={20} />
          </button>
        </div>
        <iframe
          title={`${COMPANY.name} location map`}
          src={mapEmbedUrl()}
          className="h-[380px] w-full border-y border-slate-200 sm:h-[460px]"
          loading="lazy"
        />
        <div className="flex justify-end px-5 py-3">
          <a
            href={mapOpenUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            Open in Google Maps
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}
