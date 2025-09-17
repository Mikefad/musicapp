import React from 'react';
import { buildImplicitAuthUrl } from '../auth/pkce.js';
import { getClientConfig } from './ClientConfig.jsx';

export default function ConnectButton() {
  const onClick = () => {
    const cfg = getClientConfig();
    if (!cfg?.clientId || !cfg?.redirectUri) {
      alert('Please complete Client Setup first.');
      return;
    }
    const url = buildImplicitAuthUrl({
      clientId: cfg.clientId,
      redirectUri: cfg.redirectUri,
      scopes: ['streaming','user-read-email','user-read-private','user-read-playback-state','user-modify-playback-state']
    });
    window.location.href = url;
  };
  return <button onClick={onClick} style={btn()}>Connect Spotify</button>;
}

const btn = () => ({ padding: '10px 14px', borderRadius: 10, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' });
