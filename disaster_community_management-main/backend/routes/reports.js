const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const webpush = require('web-push');

// create a report (crowdsourced update or SOS)
router.post('/', async (req, res) => {
  try {
    const { type, message, coordinates, reporterName } = req.body;
    const report = new Report({
      type,
      message,
      location: { coordinates },
      reporterName
    });
    await report.save();

    // broadcast push to subscribers (basic)
    if (global.subscriptions && global.subscriptions.length) {
      const payload = JSON.stringify({ title: 'New report', body: message || type });
      global.subscriptions.forEach(sub => webpush.sendNotification(sub, payload).catch(console.error));
    }

    res.status(201).json(report);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// get recent reports (optionally within radius)
router.get('/', async (req, res) => {
  try {
    const { lng, lat, radius = 50000 } = req.query; // radius in meters
    let reports;
    if (lng && lat) {
      reports = await Report.find({
        location: {
          $near: {
            $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
            $maxDistance: parseInt(radius)
          }
        }
      }).limit(500);
    } else {
      reports = await Report.find().sort({ createdAt: -1 }).limit(500);
    }
    res.json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
