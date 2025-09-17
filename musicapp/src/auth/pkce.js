// Implicit Grant helpers for client-only demo.
// For production, consider Authorization Code + PKCE via a small server.

export function buildImplicitAuthUrl({ clientId, redirectUri, scopes }) {
  const auth = new URL('https://accounts.spotify.com/authorize')
  auth.searchParams.set('response_type', 'token')
  auth.searchParams.set('client_id', clientId)
  auth.searchParams.set('redirect_uri', redirectUri)
  auth.searchParams.set('scope', scopes.join(' '))
  auth.searchParams.set('show_dialog', 'true')
  return auth.toString()
}

export function parseHashFragmentForToken() {
  if (!location.hash) return null
  const params = new URLSearchParams(location.hash.slice(1))
  return params.get('access_token')
}
