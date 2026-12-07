import { createServer } from 'node:http'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import { loadEnv } from './env.js'
import { askGrok, grokConfigured, grokModel } from './grok.js'

loadEnv()

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_FILE = join(__dirname, 'data.json')
const distDir = join(__dirname, '..', 'dist')
const isProd = process.env.NODE_ENV === 'production'
const PORT = Number(process.env.PORT || 8787)
const HOST = process.env.HOST || (isProd ? '0.0.0.0' : '127.0.0.1')
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'artis-admin'
const MAX_ITEMS = 2000
const chatWindows = new Map()

const emptyStore = () => ({
  quotes: [],
  visits: [],
  chats: [],
  events: [],
  tokens: [],
})

function loadStore() {
  if (!existsSync(DATA_FILE)) return emptyStore()
  try {
    return { ...emptyStore(), ...JSON.parse(readFileSync(DATA_FILE, 'utf8')) }
  } catch {
    return emptyStore()
  }
}

function saveStore(store) {
  writeFileSync(DATA_FILE, JSON.stringify(store, null, 2))
}

function cap(list) {
  return list.slice(-MAX_ITEMS)
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a))
  const right = Buffer.from(String(b))
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

function visitorIdFrom(req, body = {}) {
  return String(body.visitorId || req.headers['x-visitor-id'] || '').slice(0, 80) || 'anonymous'
}

function tooManyChats(visitorId) {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const next = (chatWindows.get(visitorId) || []).filter((time) => now - time < windowMs)
  if (next.length >= 30) return true
  next.push(now)
  chatWindows.set(visitorId, next)
  return false
}

function normalizeMessages(messages, now = new Date().toISOString()) {
  return messages.slice(-40).map((item) => ({
    from: item.from === 'user' ? 'user' : 'bot',
    text: String(item.text || '').slice(0, 1200),
    at: item.at || now,
  }))
}

function saveChat(visitorId, messages) {
  const store = loadStore()
  const now = new Date().toISOString()
  const nextMessages = normalizeMessages(messages, now)
  const existing = store.chats.find((chat) => chat.visitorId === visitorId)
  if (existing) {
    existing.messages = nextMessages
    existing.updatedAt = now
  } else {
    store.chats = cap([
      ...store.chats,
      {
        id: randomBytes(8).toString('hex'),
        visitorId,
        messages: nextMessages,
        createdAt: now,
        updatedAt: now,
      },
    ])
  }
  saveStore(store)
  return nextMessages
}

const app = express()
if (isProd) app.set('trust proxy', 1)
app.use(cors())
app.use(express.json({ limit: '512kb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'ARTIS SYSTEMS LIMITED',
    grok: grokConfigured(),
    grokModel: grokConfigured() ? grokModel() : null,
    time: new Date().toISOString(),
  })
})

app.post('/api/track', (req, res) => {
  const store = loadStore()
  const now = new Date().toISOString()
  const visitorId = visitorIdFrom(req, req.body)
  const type = String(req.body?.type || 'visit')
  const record = {
    id: randomBytes(8).toString('hex'),
    visitorId,
    path: String(req.body?.path || '/').slice(0, 200),
    section: String(req.body?.section || '').slice(0, 80),
    referrer: String(req.body?.referrer || '').slice(0, 300),
    userAgent: String(req.headers['user-agent'] || '').slice(0, 300),
    label: String(req.body?.label || '').slice(0, 120),
    createdAt: now,
  }

  if (type === 'visit') store.visits = cap([...store.visits, record])
  else store.events = cap([...store.events, { ...record, type }])

  saveStore(store)
  res.json({ ok: true })
})

app.post('/api/quotes', (req, res) => {
  const name = String(req.body?.name || '').trim()
  const email = String(req.body?.email || '').trim()
  const phone = String(req.body?.phone || '').trim()
  const contacts = String(req.body?.contacts || '').trim()
  const address = String(req.body?.address || '').trim()
  const service = String(req.body?.service || '').trim()
  const message = String(req.body?.message || '').trim()
  if (!name || !email || !phone || !contacts || !address || !service) {
    res.status(400).json({ ok: false, error: 'Name, email, phone, contacts, address, and service are required.' })
    return
  }

  const store = loadStore()
  const quote = {
    id: randomBytes(8).toString('hex'),
    name: name.slice(0, 120),
    email: email.slice(0, 160),
    phone: phone.slice(0, 80),
    contacts: contacts.slice(0, 160),
    address: address.slice(0, 240),
    service: service.slice(0, 120),
    message: message.slice(0, 2000),
    status: 'new',
    visitorId: visitorIdFrom(req, req.body),
    createdAt: new Date().toISOString(),
  }
  store.quotes = cap([...store.quotes, quote])
  store.events = cap([
    ...store.events,
    {
      id: randomBytes(8).toString('hex'),
      type: 'quote',
      visitorId: quote.visitorId,
      label: service,
      createdAt: quote.createdAt,
    },
  ])
  saveStore(store)
  res.json({ ok: true, id: quote.id })
})

app.post('/api/chats', (req, res) => {
  const visitorId = visitorIdFrom(req, req.body)
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : []
  saveChat(visitorId, messages)
  res.json({ ok: true })
})

app.get('/api/chats/status', (_req, res) => {
  res.json({ ok: true, grok: grokConfigured(), model: grokConfigured() ? grokModel() : null })
})

app.post('/api/chats/reply', async (req, res) => {
  const visitorId = visitorIdFrom(req, req.body)
  const text = String(req.body?.message || '').trim()
  if (!text) {
    res.status(400).json({ ok: false, error: 'Message is required.' })
    return
  }
  if (tooManyChats(visitorId)) {
    res.status(429).json({ ok: false, error: 'Please wait a moment before sending another message.' })
    return
  }

  const store = loadStore()
  const existing = store.chats.find((chat) => chat.visitorId === visitorId)
  const history = existing?.messages || []
  const userMessage = { from: 'user', text: text.slice(0, 800), at: new Date().toISOString() }

  try {
    const reply = await askGrok([...history, userMessage])
    const botMessage = { from: 'bot', text: reply.slice(0, 1200), at: new Date().toISOString() }
    saveChat(visitorId, [...history, userMessage, botMessage])
    const next = loadStore()
    next.events = cap([
      ...next.events,
      {
        id: randomBytes(8).toString('hex'),
        type: 'chat',
        visitorId,
        label: 'Grok customer service',
        createdAt: botMessage.at,
      },
    ])
    saveStore(next)
    res.json({ ok: true, reply: botMessage.text, grok: true })
  } catch (err) {
    const status = Number(err.status || 502)
    res.status(status >= 400 && status < 600 ? status : 502).json({
      ok: false,
      grok: grokConfigured(),
      error:
        err.message ||
        'Grok customer service is unavailable. Please try WhatsApp or the quote form.',
    })
  }
})

function requireAdmin(req, res, next) {
  const header = String(req.headers.authorization || '')
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  const store = loadStore()
  const valid = store.tokens.some((item) => item.token === token && item.expiresAt > Date.now())
  if (!valid) {
    res.status(401).json({ ok: false, error: 'Unauthorized' })
    return
  }
  next()
}

app.post('/api/admin/login', (req, res) => {
  const password = String(req.body?.password || '')
  if (!safeEqual(password, ADMIN_PASSWORD)) {
    res.status(401).json({ ok: false, error: 'Invalid password' })
    return
  }
  const store = loadStore()
  const token = randomBytes(24).toString('hex')
  store.tokens = [
    ...store.tokens.filter((item) => item.expiresAt > Date.now()),
    { token, expiresAt: Date.now() + 1000 * 60 * 60 * 12 },
  ]
  saveStore(store)
  res.json({ ok: true, token })
})

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const store = loadStore()
  const now = Date.now()
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const uniqueVisitors = new Set(store.visits.map((item) => item.visitorId)).size
  const todayVisits = store.visits.filter((item) => new Date(item.createdAt) >= todayStart).length
  const pendingQuotes = store.quotes.filter((item) => item.status === 'new').length

  const services = {}
  for (const quote of store.quotes) {
    services[quote.service] = services[quote.service] || { quotes: 0, chats: 0 }
    services[quote.service].quotes += 1
  }

  const hourly = Array.from({ length: 24 }, (_, index) => {
    const start = now - (23 - index) * 60 * 60 * 1000
    const hour = new Date(start)
    hour.setMinutes(0, 0, 0)
    const end = hour.getTime() + 60 * 60 * 1000
    return {
      label: hour.toLocaleTimeString('en-GB', { hour: '2-digit' }),
      visits: store.visits.filter((item) => {
        const t = new Date(item.createdAt).getTime()
        return t >= hour.getTime() && t < end
      }).length,
    }
  })

  const activity = [
    ...store.visits.slice(-20).map((item) => ({
      id: item.id,
      type: 'visit',
      title: `Visit ${item.section || item.path || '/'}`,
      at: item.createdAt,
    })),
    ...store.quotes.slice(-20).map((item) => ({
      id: item.id,
      type: 'quote',
      title: `Quote: ${item.service} — ${item.name}`,
      at: item.createdAt,
    })),
    ...store.chats.slice(-20).map((item) => ({
      id: item.id,
      type: 'chat',
      title: `Chat from ${item.visitorId.slice(0, 8)}`,
      at: item.updatedAt,
    })),
    ...store.events.slice(-20).map((item) => ({
      id: item.id,
      type: item.type,
      title: item.label ? `${item.type}: ${item.label}` : item.type,
      at: item.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 18)

  res.json({
    ok: true,
    totals: {
      visits: store.visits.length,
      uniqueVisitors,
      quotes: store.quotes.length,
      pendingQuotes,
      chats: store.chats.length,
      todayVisits,
      events: store.events.length,
    },
    services,
    hourly,
    recentQuotes: [...store.quotes].reverse().slice(0, 8),
    activity,
    updatedAt: new Date().toISOString(),
  })
})

app.get('/api/admin/quotes', requireAdmin, (_req, res) => {
  const store = loadStore()
  res.json({ ok: true, quotes: [...store.quotes].reverse() })
})

app.patch('/api/admin/quotes/:id', requireAdmin, (req, res) => {
  const store = loadStore()
  const quote = store.quotes.find((item) => item.id === req.params.id)
  if (!quote) {
    res.status(404).json({ ok: false, error: 'Quote not found' })
    return
  }
  const status = String(req.body?.status || quote.status)
  if (['new', 'reviewed', 'closed'].includes(status)) quote.status = status
  saveStore(store)
  res.json({ ok: true, quote })
})

app.get('/api/admin/visits', requireAdmin, (_req, res) => {
  const store = loadStore()
  res.json({ ok: true, visits: [...store.visits].reverse().slice(0, 300) })
})

app.get('/api/admin/chats', requireAdmin, (_req, res) => {
  const store = loadStore()
  res.json({ ok: true, chats: [...store.chats].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)) })
})

if (!existsSync(dirname(DATA_FILE))) mkdirSync(dirname(DATA_FILE), { recursive: true })
if (!existsSync(DATA_FILE)) saveStore(emptyStore())

if (existsSync(join(distDir, 'index.html'))) {
  app.use('/assets', express.static(join(distDir, 'assets'), { maxAge: '1y', immutable: true }))
  app.use(express.static(distDir, { index: false }))
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({ ok: false, error: 'Not found' })
      return
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next()
      return
    }
    res.sendFile(join(distDir, 'index.html'))
  })
}

const passenger = globalThis.PhusionPassenger
if (passenger) passenger.configure({ autoInstall: false })

const server = createServer(app)
const onListen = () => {
  console.log(passenger ? 'ARTIS site running on cPanel' : `ARTIS site on http://${HOST}:${PORT}`)
  console.log(
    grokConfigured()
      ? `Grok customer service ready (${grokModel()})`
      : 'Grok customer service waiting for XAI_API_KEY in .env',
  )
  if (!existsSync(join(distDir, 'index.html'))) {
    console.log('Website files not built yet. Run npm run build before going live.')
  }
}

if (passenger) server.listen('passenger', onListen)
else server.listen(PORT, HOST, onListen)
