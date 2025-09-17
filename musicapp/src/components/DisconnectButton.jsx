import React from 'react'
import { clearAccessToken } from '../api.js'

export default function DisconnectButton() {
  const onClick = () => {
    clearAccessToken()
    window.location.reload()
  }
  return <button onClick={onClick} style={btnDanger()}>Disconnect</button>
}

function btnDanger() {
  return {
    padding: '10px 14px',
    borderRadius: 10,
    border: '1px solid #f44336',
    background: '#f44336',
    color: 'white',
    fontWeight: 600,
    cursor: 'pointer'
  }
}
