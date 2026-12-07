import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function VisitorsPage() {
  const [visits, setVisits] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    const load = async () => {
      try {
        const data = await api('/api/admin/visits')
        if (live) {
          setVisits(data.visits)
          setError('')
        }
      } catch (err) {
        if (live) setError(err.message)
      }
    }
    load()
    const id = setInterval(load, 5000)
    return () => {
      live = false
      clearInterval(id)
    }
  }, [])

  if (error) return <p className="text-red-600">{error}</p>

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-lg font-bold text-brand-navy">Visitor log</h2>
        <p className="text-sm text-slate-500">Page and section views from the live site.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">When</th>
              <th className="px-5 py-3 font-medium">Visitor</th>
              <th className="px-5 py-3 font-medium">Section</th>
              <th className="px-5 py-3 font-medium">Path</th>
              <th className="px-5 py-3 font-medium">Device</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((visit) => (
              <tr key={visit.id} className="border-t border-slate-100">
                <td className="px-5 py-3 whitespace-nowrap text-slate-500">
                  {new Date(visit.createdAt).toLocaleString()}
                </td>
                <td className="px-5 py-3 font-mono text-xs">{visit.visitorId.slice(0, 8)}</td>
                <td className="px-5 py-3">{visit.section || 'home'}</td>
                <td className="px-5 py-3">{visit.path}</td>
                <td className="max-w-xs truncate px-5 py-3 text-slate-500" title={visit.userAgent}>
                  {visit.userAgent || '—'}
                </td>
              </tr>
            ))}
            {visits.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                  No visits recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
