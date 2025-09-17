import React from 'react'
import { initPlayer } from '../player/sdk.js'
import { getAccessToken } from '../api.js'

export default function InitPlayerButton({ onReady }) {
  const onClick = async () => {
    if (!getAccessToken()) {
      alert('Please connect your Spotify Premium account first.')
      return
    }
    const { player, deviceId } = await initPlayer(getAccessToken)
    onReady({ player, deviceId })
  }

  return <button onClick={onClick} style={btn()}>1) Init Player</button>
}

function btn() {
  return {
    padding: '10px 14px',
    borderRadius: 10,
    border: '1px solid #ddd',
    background: '#fff',
    cursor: 'pointer'
  }
}
