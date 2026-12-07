import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function ChatsPage() {
  const [chats, setChats] = useState([])
  const [active, setActive] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    const load = async () => {
      try {
        const data = await api('/api/admin/chats')
        if (live) {
          setChats(data.chats)
          setActive((current) => current || data.chats[0] || null)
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

  const selected = chats.find((chat) => chat.id === active?.id) || chats[0]

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-4 py-3 text-sm font-bold text-brand-navy">
          Sessions
        </div>
        <ul>
          {chats.map((chat) => (
            <li key={chat.id}>
              <button
                type="button"
                onClick={() => setActive(chat)}
                className={`w-full px-4 py-3 text-left text-sm ${
                  selected?.id === chat.id ? 'bg-brand/10 text-brand-navy' : 'hover:bg-slate-50'
                }`}
              >
                <p className="font-medium">Visitor {chat.visitorId.slice(0, 8)}</p>
                <p className="text-xs text-slate-500">
                  {new Date(chat.updatedAt).toLocaleString()}
                </p>
              </button>
            </li>
          ))}
          {chats.length === 0 && (
            <li className="px-4 py-8 text-sm text-slate-500">No chats yet.</li>
          )}
        </ul>
      </aside>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-brand-navy">Conversation</h2>
        <p className="text-sm text-slate-500">Grok customer-service chats from the public site.</p>
        <div className="mt-4 max-h-[70vh] space-y-3 overflow-y-auto">
          {(selected?.messages || []).map((message, index) => (
            <p
              key={index}
              className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                message.from === 'user'
                  ? 'ml-auto bg-brand text-white'
                  : 'bg-slate-100 text-slate-800'
              }`}
            >
              {message.text}
            </p>
          ))}
          {!selected && <p className="text-sm text-slate-500">Select a chat session.</p>}
        </div>
      </section>
    </div>
  )
}
