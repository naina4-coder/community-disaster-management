# Community Disaster Response — Full Scaffold

## Overview
Full MERN scaffold (backend + frontend) providing:
- Reports (crowdsourced updates, SOS)
- Volunteer registration
- Leaflet map view in frontend
- Service worker and push subscription endpoint

## Run locally
1. Backend:
   - cd backend
   - npm install
   - copy .env.example to .env and set values
   - npm run dev

2. Frontend:
   - cd frontend
   - npm install
   - copy .env.example to .env and set values
   - npm start

Notes:
- Generate VAPID keys with `npx web-push generate-vapid-keys` and paste into environment.
- Service worker & push require HTTPS in production.
