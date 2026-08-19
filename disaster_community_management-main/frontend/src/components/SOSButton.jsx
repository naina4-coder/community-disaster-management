import React from 'react';
import API from '../services/api';

export default function SOSButton() {
  const sendSOS = () => {
    if (!navigator.geolocation) return alert('Location not supported');
    navigator.geolocation.getCurrentPosition(async pos => {
      const coords = [pos.coords.longitude, pos.coords.latitude];
      try {
        await API.post('/reports', { type: 'sos', message: 'SOS — need help', coordinates: coords, reporterName: 'Anonymous' });
        alert('SOS sent');
      } catch (err) {
        console.error(err);
        alert('Failed to send SOS');
      }
    }, () => alert('Allow location'));
  };

  return <button onClick={sendSOS} className="btn btn-danger" aria-label="Send SOS distress signal">SOS</button>;
}
