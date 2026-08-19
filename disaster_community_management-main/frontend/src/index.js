import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(<App />);

// register service worker (simple)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').then(() => console.log('SW registered')).catch(console.error);
}
