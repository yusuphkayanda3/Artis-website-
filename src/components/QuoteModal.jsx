import { useEffect, useState } from 'react'
import { Mail, MessageCircle, X } from 'lucide-react'
import { SERVICES, emailQuoteUrl, whatsappQuoteUrl } from '../data/company'
import Logo from './Logo'
import { api, getVisitorId } from '../lib/api'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  contacts: '',
  address: '',
  message: '',
}

export default function QuoteModal({ open, service, onServiceChange, onClose }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [payload, setPayload] = useState(null)

  useEffect(() => {
    if (!open) {
      setSent(false)
      setError('')
      setSaving(false)
      setForm(emptyForm)
      setPayload(null)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (error) setError('')
  }

  const quotePayload = () => ({
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    contacts: form.contacts.trim(),
    address: form.address.trim(),
    service,
    message: form.message.trim(),
  })

  const submit = async (event) => {
    event.preventDefault()
    const channel = event.nativeEvent.submitter?.value || 'whatsapp'
    const next = quotePayload()
    setSaving(true)
    setError('')
    try {
      await api('/api/quotes', {
        method: 'POST',
        body: JSON.stringify({
          ...next,
          visitorId: getVisitorId(),
        }),
      })
      setPayload(next)
      setSent(true)
      const url = channel === 'email' ? emailQuoteUrl(next) : whatsappQuoteUrl(next)
      window.open(url, '_blank', 'noopener,noreferrer')
    } catch (err) {
      setError(err.message || 'Could not send request')
    } finally {
      setSaving(false)
    }
  }

  const fieldClass =
    'mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2.5 outline-none focus:border-brand'

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p id="quote-title" className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Get a quote
            </p>
            <div className="mt-2">
              <Logo className="h-12 w-auto max-w-[220px]" on="light" />
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              Tell us about the workplace. We will come back to you with a clear next step.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-neutral-500"
            aria-label="Close quote form"
          >
            <X size={20} />
          </button>
        </div>

        {sent ? (
          <div className="mt-6 space-y-3">
            <p className="rounded-xl bg-neutral-50 p-4 text-sm text-neutral-700">
              Request received for {service || 'a service'}. Continue on WhatsApp or email if a new window did not open.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappQuoteUrl(payload || quotePayload())}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold tracking-wide text-white uppercase"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={emailQuoteUrl(payload || quotePayload())}
                className="btn-brand inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold tracking-wide text-white uppercase"
              >
                <Mail size={16} />
                Email
              </a>
            </div>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <label className="block text-sm font-medium text-neutral-700">
              Name
              <input
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Your full name"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Phone numbers
              <input
                required
                type="tel"
                value={form.phone}
                onChange={update('phone')}
                placeholder="07XX XXX XXX"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Contacts
              <input
                required
                value={form.contacts}
                onChange={update('contacts')}
                placeholder="Other contact person or number"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Address
              <input
                required
                value={form.address}
                onChange={update('address')}
                placeholder="Site or office location"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Service
              <select
                required
                value={service}
                onChange={(e) => onServiceChange(e.target.value)}
                className={fieldClass}
              >
                <option value="">Select a service</option>
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Message
              <textarea
                rows={3}
                value={form.message}
                onChange={update('message')}
                placeholder="What should ARTIS look at on this site?"
                className={fieldClass}
              />
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="submit"
                name="channel"
                value="whatsapp"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold tracking-wide text-white uppercase hover:brightness-110 disabled:opacity-70"
              >
                <MessageCircle size={16} />
                {saving ? 'Sending…' : 'WhatsApp'}
              </button>
              <button
                type="submit"
                name="channel"
                value="email"
                disabled={saving}
                className="btn-brand inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold tracking-wide text-white uppercase hover:brightness-110 disabled:opacity-70"
              >
                <Mail size={16} />
                {saving ? 'Sending…' : 'Email'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
