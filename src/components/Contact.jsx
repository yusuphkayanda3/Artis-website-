import { Mail, MapPin, MessageCircle, MessageSquareText } from 'lucide-react'
import { COMPANY, whatsappChatUrl, whatsappDisplay } from '../data/company'

export default function Contact({ onQuote, onOpenMap }) {
  return (
    <section id="contact" className="bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-[12px] font-semibold tracking-[0.22em] text-brand uppercase">
          Contact
        </p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          Tell us what your site needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-600">
          We reply from Sukari, Dar es Salaam. Open the map, send an email, start
          WhatsApp, or request a quote.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={onOpenMap}
            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-brand/40 hover:shadow-md"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <MapPin size={22} />
            </span>
            <p className="mt-4 text-sm font-semibold text-brand-navy">Address</p>
            <p className="mt-1 text-sm text-slate-600">{COMPANY.address}</p>
            <p className="mt-1 text-xs text-slate-500">{COMPANY.operations}</p>
            <p className="mt-2 text-xs font-semibold text-brand">View on map</p>
          </button>
          <a
            href={`mailto:${COMPANY.email}`}
            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-brand/40 hover:shadow-md"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Mail size={22} />
            </span>
            <p className="mt-4 text-sm font-semibold text-brand-navy">Email</p>
            <p className="mt-1 text-sm text-slate-600">{COMPANY.email}</p>
          </a>
          <a
            href={whatsappChatUrl()}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:border-[#25D366]/50 hover:shadow-md"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#128C7E]">
              <MessageCircle size={22} />
            </span>
            <p className="mt-4 text-sm font-semibold text-brand-navy">WhatsApp</p>
            <p className="mt-1 text-sm text-slate-600">{whatsappDisplay()}</p>
            <p className="mt-1 text-xs text-slate-500">Chat with our team</p>
          </a>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => onQuote()}
            className="btn-brand inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-bold tracking-wide text-white uppercase"
          >
            <MessageSquareText size={16} />
            Get a Quote
          </button>
        </div>
      </div>
    </section>
  )
}
