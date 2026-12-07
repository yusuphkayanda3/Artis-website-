import { useEffect, useState } from 'react'
import { Eye, FileText, MessageSquare, Users } from 'lucide-react'
import { api } from '../../lib/api'
import { SERVICES } from '../../data/company'

function StatCard({ label, value, icon: Icon, hint }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="rounded-lg bg-brand/10 p-2 text-brand">
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-brand-navy">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  )
}

export default function Overview() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    const load = async () => {
      try {
        const next = await api('/api/admin/overview')
        if (live) {
          setData(next)
          setError('')
        }
      } catch (err) {
        if (live) setError(err.message)
      }
    }
    load()
    const id = setInterval(load, 4000)
    return () => {
      live = false
      clearInterval(id)
    }
  }, [])

  if (error) return <p className="text-red-600">{error}</p>
  if (!data) return <p className="text-slate-500">Loading monitor…</p>

  const maxHour = Math.max(1, ...data.hourly.map((item) => item.visits))

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Visits today" value={data.totals.todayVisits} icon={Eye} />
        <StatCard label="Unique visitors" value={data.totals.uniqueVisitors} icon={Users} />
        <StatCard label="Quote requests" value={data.totals.quotes} icon={FileText} hint={`${data.totals.pendingQuotes} new`} />
        <StatCard label="Chat sessions" value={data.totals.chats} icon={MessageSquare} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="text-sm font-bold text-brand-navy">Traffic — last 24 hours</h2>
          <div className="mt-6 flex h-40 items-end gap-1.5">
            {data.hourly.map((item, index) => (
              <div key={`${item.label}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-brand-navy to-brand-cyan"
                  style={{ height: `${Math.max(6, (item.visits / maxHour) * 100)}%` }}
                  title={`${item.label}: ${item.visits}`}
                />
                {index % 3 === 0 && (
                  <span className="text-[10px] text-slate-400">{item.label}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-brand-navy">Service interest</h2>
          <ul className="mt-4 space-y-3">
            {SERVICES.map((service) => {
              const count = data.services[service.title]?.quotes || 0
              const max = Math.max(1, ...Object.values(data.services).map((item) => item.quotes || 0))
              return (
                <li key={service.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">{service.title}</span>
                    <span className="font-semibold text-brand-navy">{count}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full bg-brand"
                      style={{ width: `${(count / max) * 100}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-brand-navy">Latest quotes</h2>
          <div className="mt-4 space-y-3">
            {data.recentQuotes.length === 0 && (
              <p className="text-sm text-slate-500">No quote requests yet.</p>
            )}
            {data.recentQuotes.map((quote) => (
              <article key={quote.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{quote.name}</p>
                  <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-semibold text-brand uppercase">
                    {quote.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{quote.service}</p>
                {(quote.email || quote.phone) && (
                  <p className="mt-1 text-sm text-slate-500">
                    {[quote.email, quote.phone].filter(Boolean).join(' · ')}
                  </p>
                )}
                {quote.address && <p className="mt-1 text-sm text-slate-500">{quote.address}</p>}
                {quote.message && <p className="mt-1 text-sm text-slate-500">{quote.message}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-brand-navy">Live activity</h2>
          <ul className="mt-4 space-y-3">
            {data.activity.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3 text-sm">
                <span className="text-slate-700">{item.title}</span>
                <span className="shrink-0 text-xs text-slate-400">
                  {new Date(item.at).toLocaleTimeString()}
                </span>
              </li>
            ))}
            {data.activity.length === 0 && (
              <li className="text-sm text-slate-500">Waiting for site activity.</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  )
}
