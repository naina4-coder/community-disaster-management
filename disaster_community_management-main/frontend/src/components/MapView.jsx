import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import API from '../services/api';

export default function MapView() {
  const [reports, setReports] = useState([]);
  const [center, setCenter] = useState([20.5937, 78.9629]); // India as default

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await API.get('/reports');
        setReports(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReports();

    const id = setInterval(fetchReports, 15000); // poll every 15s for simplicity
    return () => clearInterval(id);
  }, []);

  return (
    <MapContainer center={center} zoom={5} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {reports.map(r => (
        <Marker key={r._id} position={[r.location.coordinates[1], r.location.coordinates[0]]}>
          <Popup>
            <strong>{r.type}</strong>
            <div>{r.message}</div>
            <small>{new Date(r.createdAt).toLocaleString()}</small>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
