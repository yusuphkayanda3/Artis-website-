import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([])
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const data = await api('/api/admin/quotes')
      setQuotes(data.quotes)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 5000)
    return () => clearInterval(id)
  }, [])

  const updateStatus = async (id, status) => {
    await api(`/api/admin/quotes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
    load()
  }

  if (error) return <p className="text-red-600">{error}</p>

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-lg font-bold text-brand-navy">Quote requests</h2>
        <p className="text-sm text-slate-500">Requests sent from the public site.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">When</th>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Contacts</th>
              <th className="px-5 py-3 font-medium">Address</th>
              <th className="px-5 py-3 font-medium">Service</th>
              <th className="px-5 py-3 font-medium">Message</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote.id} className="border-t border-slate-100">
                <td className="px-5 py-3 whitespace-nowrap text-slate-500">
                  {new Date(quote.createdAt).toLocaleString()}
                </td>
                <td className="px-5 py-3 font-medium text-slate-900">{quote.name}</td>
                <td className="px-5 py-3 text-slate-600">{quote.email || '—'}</td>
                <td className="px-5 py-3 text-slate-600">{quote.phone || '—'}</td>
                <td className="px-5 py-3 text-slate-600">{quote.contacts || '—'}</td>
                <td className="px-5 py-3 text-slate-600">{quote.address || '—'}</td>
                <td className="px-5 py-3">{quote.service}</td>
                <td className="max-w-sm px-5 py-3 text-slate-600">{quote.message || '—'}</td>
                <td className="px-5 py-3">
                  <select
                    value={quote.status}
                    onChange={(e) => updateStatus(quote.id, e.target.value)}
                    className="rounded-lg border border-slate-300 px-2 py-1 text-sm"
                  >
                    <option value="new">new</option>
                    <option value="reviewed">reviewed</option>
                    <option value="closed">closed</option>
                  </select>
                </td>
              </tr>
            ))}
            {quotes.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-10 text-center text-slate-500">
                  No quotes yet. Submit one from the public site to see it here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
