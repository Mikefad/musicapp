export async function api(url, opts = {}) {
  const token = localStorage.getItem('access_token')
  if (!token) throw new Error('No access token')
  const headers = new Headers(opts.headers || {})
  headers.set('Authorization', `Bearer ${token}`)
  headers.set('Content-Type', 'application/json')
  return fetch(url, { ...opts, headers })
}

export function setAccessToken(token) {
  localStorage.setItem('access_token', token)
}

export function getAccessToken() {
  return localStorage.getItem('access_token')
}

export function clearAccessToken() {
  localStorage.removeItem('access_token')
}
