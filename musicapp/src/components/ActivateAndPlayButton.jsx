import React from 'react';
import { activateAndTransfer, playAlbumOnDevice } from '../player/sdk.js';
import { getClientConfig } from './ClientConfig.jsx';

export default function ActivateAndPlayButton({ player, deviceId }) {
  const onClick = async () => {
    const cfg = getClientConfig();
    if (!cfg?.albumId) {
      alert('Please set an Album ID in Client Setup.');
      return;
    }
    if (!player || !deviceId) {
      alert('Initialize the player first');
      return;
    }
    // iOS Safari: must be inside a user gesture
    await activateAndTransfer(player, deviceId);
    await playAlbumOnDevice(deviceId, cfg.albumId);
  };

  return <button onClick={onClick} style={btnPrimary()}>2) Activate & Play Album</button>;
}

const btnPrimary = () => ({ padding: '10px 14px', borderRadius: 10, border: '1px solid #1DB954', background: '#1DB954', color: '#fff', fontWeight: 600, cursor: 'pointer' });
