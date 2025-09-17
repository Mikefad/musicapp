import React from 'react'
import { previousTrack, pause, resume, nextTrack } from '../player/sdk.js'

export default function TransportControls() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button onClick={previousTrack} style={btn()}>Prev</button>
      <button onClick={pause} style={btn()}>Pause</button>
      <button onClick={resume} style={btn()}>Play</button>
      <button onClick={nextTrack} style={btn()}>Next</button>
    </div>
  )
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
