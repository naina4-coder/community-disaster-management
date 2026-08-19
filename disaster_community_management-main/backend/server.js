require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const reports = require('./routes/reports');
const volunteers = require('./routes/volunteers');
const webpush = require('web-push');

const app = express();
app.use(cors());
app.use(express.json());

// connect DB
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/cdr');

// VAPID keys for web-push. Generate with web-push generate-vapid-keys
if (process.env.VAPID_PUBLIC && process.env.VAPID_PRIVATE) {
  webpush.setVapidDetails('mailto:admin@example.com', process.env.VAPID_PUBLIC, process.env.VAPID_PRIVATE);
}

// simple route to accept subscription from client
app.post('/api/subscribe', (req, res) => {
  const sub = req.body;
  global.subscriptions = global.subscriptions || [];
  global.subscriptions.push(sub);
  res.status(201).json({ ok: true });
});

app.use('/api/reports', reports);
app.use('/api/volunteers', volunteers);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on', PORT));
