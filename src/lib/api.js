const KEY = 'artis_visitor_id'

export function getVisitorId() {
  const existing = localStorage.getItem(KEY)
  if (existing) return existing
  const id = crypto.randomUUID()
  localStorage.setItem(KEY, id)
  return id
}

export function adminToken() {
  return localStorage.getItem('artis_admin_token') || ''
}

export function setAdminToken(token) {
  if (token) localStorage.setItem('artis_admin_token', token)
  else localStorage.removeItem('artis_admin_token')
}

export async function api(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'x-visitor-id': getVisitorId(),
    ...(options.headers || {}),
  }
  const token = adminToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(path, { ...options, headers })
  const data = await response.json().catch(() => ({}))
  if (response.status === 401 && path.startsWith('/api/admin') && path !== '/api/admin/login') {
    setAdminToken('')
    if (window.location.pathname.startsWith('/admin')) {
      window.location.replace('/admin/login')
    }
  }
  if (!response.ok) {
    const error = new Error(data.error || 'Request failed')
    error.status = response.status
    throw error
  }
  return data
}

export function track(type, payload = {}) {
  api('/api/track', {
    method: 'POST',
    body: JSON.stringify({
      type,
      path: window.location.pathname + window.location.hash,
      referrer: document.referrer,
      visitorId: getVisitorId(),
      ...payload,
    }),
  }).catch(() => {})
}
