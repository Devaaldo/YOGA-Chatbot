const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

async function request(path, { body, timeoutMs = 20000 } = {}) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    })
    if (!res.ok) throw new Error(`${path} answered ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

// Render's free tier sleeps; the first call can take close to a minute.
export const health = () => request('/api/health', { timeoutMs: 75000 })
export const points = () => request('/api/points')
export const meta = () => request('/api/meta')
export const places = (limit = 160) => request(`/api/places?limit=${limit}&sort=rating`)
export const chat = (message, lang) => request('/api/chat', { body: { message, lang } })
