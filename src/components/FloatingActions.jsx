import { useEffect, useMemo, useRef, useState } from 'react'
import { Bot, Loader2, MessageCircle, Send, X } from 'lucide-react'
import { COMPANY, SERVICES, whatsappChatUrl } from '../data/company'
import { api, getVisitorId, track } from '../lib/api'

const welcome = {
  from: 'bot',
  text: `Hello. I am the ARTIS assistant. Tell me what your workplace needs — computers, cameras, ICT / data links, or a website — and I will point you to the next step.`,
}

export default function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([welcome])
  const [sending, setSending] = useState(false)
  const [grokOnline, setGrokOnline] = useState(null)
  const listRef = useRef(null)

  const serviceHint = useMemo(() => SERVICES.map((s) => s.title).join(', '), [])

  useEffect(() => {
    api('/api/chats/status')
      .then((data) => setGrokOnline(Boolean(data.grok)))
      .catch(() => setGrokOnline(false))
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, sending, chatOpen])

  const send = async (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text || sending) return
    const userMessage = { from: 'user', text, at: new Date().toISOString() }
    setMessages((current) => [...current, userMessage])
    setInput('')
    setSending(true)
    try {
      const data = await api('/api/chats/reply', {
        method: 'POST',
        body: JSON.stringify({ visitorId: getVisitorId(), message: text }),
      })
      setMessages((current) => [
        ...current,
        { from: 'bot', text: data.reply, at: new Date().toISOString() },
      ])
      setGrokOnline(true)
    } catch (err) {
      setMessages((current) => [
        ...current,
        {
          from: 'bot',
          text:
            err.message ||
            'Grok is unavailable right now. Please try again, or use WhatsApp / Get a Quote.',
          at: new Date().toISOString(),
        },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed right-4 bottom-5 z-[70] flex flex-col items-end gap-3">
      {chatOpen && (
        <div className="mb-1 w-[min(92vw,380px)] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">{COMPANY.shortName} Assist</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/80">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${grokOnline ? 'bg-emerald-300' : 'bg-amber-300'}`}
                />
                {grokOnline === false ? 'Connecting Grok…' : 'Customer service · Grok'}
              </p>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>
          <div ref={listRef} className="max-h-80 space-y-2 overflow-y-auto p-3 text-sm">
            {messages.map((msg, i) => (
              <p
                key={`${msg.at || i}-${i}`}
                className={`rounded-xl px-3 py-2 ${
                  msg.from === 'bot' ? 'bg-neutral-100 text-neutral-800' : 'bg-brand text-white'
                }`}
              >
                {msg.text}
              </p>
            ))}
            {sending && (
              <p className="inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2 text-neutral-500">
                <Loader2 size={14} className="animate-spin" />
                Grok is typing…
              </p>
            )}
            <p className="text-[11px] text-neutral-400">
              Local support for {serviceHint}.
            </p>
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-black/10 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What does your site need?"
              disabled={sending}
              className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand disabled:bg-neutral-50"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="rounded-lg bg-brand p-2 text-white disabled:opacity-50"
              aria-label="Send"
            >
              {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            </button>
          </form>
        </div>
      )}

      <a
        href={whatsappChatUrl()}
        target="_blank"
        rel="noreferrer"
        onClick={() => track('event', { type: 'whatsapp_open', label: 'WhatsApp', section: 'contact' })}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} fill="currentColor" />
      </a>
      <button
        type="button"
        onClick={() => {
          track('event', { type: 'chat_open', label: 'Grok chat', section: 'chat' })
          setChatOpen((v) => !v)
        }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg"
        aria-label="Open Grok customer service"
      >
        <Bot size={26} />
      </button>
    </div>
  )
}
