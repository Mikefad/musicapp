import React, { useState } from 'react';

const KEY = 'spotify_client_config';

export function getClientConfig() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; }
  catch { return null; }
}

export default function ClientConfig({ onSaved }) {
  const existing = getClientConfig();
  const [clientId, setClientId] = useState(existing?.clientId || '');
  const [redirectUri, setRedirectUri] = useState(existing?.redirectUri || (window.location.origin + '/'));
  const [albumId, setAlbumId] = useState(existing?.albumId || '');

  const save = () => {
    if (!clientId || !redirectUri || !albumId) {
      alert('Please fill Client ID, Redirect URI, and Album ID');
      return;
    }
    localStorage.setItem(KEY, JSON.stringify({ clientId, redirectUri, albumId }));
    onSaved?.({ clientId, redirectUri, albumId });
  };

  return (
    <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 12, marginBottom: 12 }}>
      <h3 style={{ marginTop: 0 }}>Client Setup</h3>
      <p style={{ marginTop: 0, fontSize: 13, opacity: 0.8 }}>
        Paste your <b>Spotify Client ID</b>, a <b>Redirect URI</b> that’s whitelisted in the Spotify dashboard,
        and a <b>Test Album ID</b> (from any album link).
      </p>

      <label style={row()}>
        <span style={label()}>Client ID</span>
        <input style={input()} value={clientId} onChange={e => setClientId(e.target.value)} placeholder="e.g. 1234abcd..." />
      </label>

      <label style={row()}>
        <span style={label()}>Redirect URI</span>
        <input style={input()} value={redirectUri} onChange={e => setRedirectUri(e.target.value)} placeholder="https://yourapp.com/" />
      </label>

      <label style={row()}>
        <span style={label()}>Album ID</span>
        <input style={input()} value={albumId} onChange={e => setAlbumId(e.target.value)} placeholder="e.g. 4aawyAB9vmqN3uQ7FjRGTy" />
      </label>

      <button onClick={save} style={btnPrimary()}>Save</button>
    </div>
  );
}

const row = () => ({ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center', gap: 8, margin: '8px 0' });
const label = () => ({ fontSize: 13, opacity: 0.8 });
const input = () => ({ padding: '10px 12px', border: '1px solid #ddd', borderRadius: 8, width: '100%' });
const btnPrimary = () => ({ padding: '10px 14px', borderRadius: 10, border: '1px solid #1DB954', background: '#1DB954', color: '#fff', fontWeight: 600, cursor: 'pointer' });
