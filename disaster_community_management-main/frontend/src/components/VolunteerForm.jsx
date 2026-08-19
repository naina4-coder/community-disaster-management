import React, { useState } from 'react';
import API from '../services/api';

export default function VolunteerForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!navigator.geolocation) return alert('Location not supported');
    setBusy(true);
    navigator.geolocation.getCurrentPosition(async pos => {
      const coords = [pos.coords.longitude, pos.coords.latitude];
      try {
        await API.post('/volunteers', { name, phone, skills: skills.split(',').map(s => s.trim()).filter(Boolean), coordinates: coords });
        setName(''); setPhone(''); setSkills('');
        alert('Thanks — you are registered');
      } catch (err) {
        console.error(err);
        alert('Failed to register');
      } finally {
        setBusy(false);
      }
    }, () => { alert('Allow location'); setBusy(false); });
  };

  return (
    <form onSubmit={submit} className="form grid-2" noValidate>
      <div className="field">
        <label className="label" htmlFor="name">Full name</label>
        <input id="name" className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Asha Kumar" required />
      </div>
      <div className="field">
        <label className="label" htmlFor="phone">Phone</label>
        <input id="phone" className="input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. +91 98765 43210" required />
      </div>
      <div className="field" style={{ gridColumn: '1 / -1' }}>
        <label className="label" htmlFor="skills">Skills</label>
        <input id="skills" className="input" value={skills} onChange={e => setSkills(e.target.value)} placeholder="First aid, driving, cooking" />
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Registering…' : 'Register as Volunteer'}</button>
      </div>
    </form>
  );
}
