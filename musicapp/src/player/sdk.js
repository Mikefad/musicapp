import { api } from '../api.js'

export function initPlayer(getToken) {
  return new Promise((resolve, reject) => {
    const ready = () => {
      const token = getToken()
      if (!token) {
        reject(new Error('No access token for player'))
        return
      }
      const player = new window.Spotify.Player({
        name: 'Mini Web Player',
        getOAuthToken: cb => cb(getToken()),
        volume: 0.7
      })

      player.addListener('ready', ({ device_id }) => {
        resolve({ player, deviceId: device_id })
      })

      player.addListener('initialization_error', ({ message }) => console.error('init_error', message))
      player.addListener('authentication_error', ({ message }) => console.error('auth_error', message))
      player.addListener('account_error', ({ message }) => console.error('acct_error', message))
      player.addListener('playback_error', ({ message }) => console.error('pb_error', message))

      player.connect()
    }

    if (window.Spotify) ready()
    else window.onSpotifyWebPlaybackSDKReady = ready
  })
}

export async function activateAndTransfer(player, deviceId) {
  // Critical for iOS Safari: must be in a user gesture handler
  if (player && typeof player.activateElement === 'function') {
    await player.activateElement()
  }
  await api('https://api.spotify.com/v1/me/player', {
    method: 'PUT',
    body: JSON.stringify({ device_ids: [deviceId], play: false })
  })
}

export async function playAlbumOnDevice(deviceId, albumId) {
  await api(`https://api.spotify.com/v1/me/player/play?device_id=${encodeURIComponent(deviceId)}`, {
    method: 'PUT',
    body: JSON.stringify({ context_uri: `spotify:album:${albumId}` })
  })
}

export async function pause() {
  await api('https://api.spotify.com/v1/me/player/pause', { method: 'PUT' })
}

export async function resume() {
  await api('https://api.spotify.com/v1/me/player/play', { method: 'PUT' })
}

export async function nextTrack() {
  await api('https://api.spotify.com/v1/me/player/next', { method: 'POST' })
}

export async function previousTrack() {
  await api('https://api.spotify.com/v1/me/player/previous', { method: 'POST' })
}
