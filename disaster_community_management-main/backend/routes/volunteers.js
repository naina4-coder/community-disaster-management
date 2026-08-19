const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');

// register volunteer
router.post('/', async (req, res) => {
  try {
    const { name, phone, skills, coordinates } = req.body;
    const v = new Volunteer({ name, phone, skills, location: { coordinates } });
    await v.save();
    res.status(201).json(v);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// list nearby volunteers
router.get('/nearby', async (req, res) => {
  try {
    const { lng, lat, radius = 50000 } = req.query;
    if (!lng || !lat) return res.status(400).json({ error: 'lng & lat required' });
    const volunteers = await Volunteer.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(radius)
        }
      }
    }).limit(200);
    res.json(volunteers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
