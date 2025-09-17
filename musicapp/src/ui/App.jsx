import React, { useEffect, useRef, useState } from 'react';
import { parseHashFragmentForToken } from '../auth/pkce.js';
import { setAccessToken, getAccessToken } from '../api.js';
import ClientConfig from '../components/ClientConfig.jsx';
import ConnectButton from '../components/ConnectButton.jsx';
import InitPlayerButton from '../components/InitPlayerButton.jsx';
import ActivateAndPlayButton from '../components/ActivateAndPlayButton.jsx';
import TransportControls from '../components/TransportControls.jsx';
import DisconnectButton from '../components/DisconnectButton.jsx';

export default function App() {
  const [deviceId, setDeviceId] = useState(null);
  const playerRef = useRef(null);

  useEffect(() => {
    const token = parseHashFragmentForToken();
    if (token) {
      setAccessToken(token);
      history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const onVis = () => {};
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const handlePlayerReady = ({ player, deviceId }) => {
    playerRef.current = player;
    setDeviceId(deviceId);
  };

  const connected = Boolean(getAccessToken());

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <h1 style={{ marginTop: 0 }}>Spotify Web Playback (React, JS)</h1>

        {/* 🔹 This is the visible place for clients to paste Client ID / Redirect URI / Album ID */}
        <ClientConfig onSaved={() => window.location.reload()} />

        {!connected ? (
          <>
            <p>Connect a Spotify Premium account to begin.</p>
            <ConnectButton />
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <InitPlayerButton onReady={handlePlayerReady} />
              <ActivateAndPlayButton player={playerRef.current} deviceId={deviceId} />
            </div>
            <TransportControls />
            <div style={{ marginTop: 16 }}><DisconnectButton /></div>
            <p style={{ fontSize: 12, opacity: 0.7, marginTop: 12 }}>
              Tip: On iOS Safari, always tap <b>Activate &amp; Play Album</b> after initializing the player.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, WebkitTapHighlightColor: 'transparent', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' },
  card: { width: '100%', maxWidth: 520, borderRadius: 16, padding: 20, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }
};
