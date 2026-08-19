import React from 'react';
import MapView from './components/MapView';
import SOSButton from './components/SOSButton';
import VolunteerForm from './components/VolunteerForm';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">⚑</div>
          <div>
            <h1>Community Disaster Response</h1>
            <small className="muted">Real-time map and assistance</small>
          </div>
        </div>
        <div className="muted">PWA</div>
      </header>

      <main className="app-main">
        <div className="shell">
          <section className="map-card">
            <div className="map-wrap">
              <MapView />
            </div>
            <div className="fab">
              <SOSButton />
            </div>
          </section>

          <aside className="panel">
            <div className="panel-card">
              <h3>Volunteer signup</h3>
              <VolunteerForm />
            </div>
            <div className="panel-card">
              <h3>Tips</h3>
              <p className="muted">Share accurate location. Include specific needs. Stay safe and follow local guidance.</p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="app-footer">© {new Date().getFullYear()} Community Disaster Response</footer>
    </div>
  );
}
