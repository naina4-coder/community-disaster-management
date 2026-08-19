const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  skills: [String],
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number] }
  },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

VolunteerSchema.index({ location: '2dsphere' });
module.exports = mongoose.model('Volunteer', VolunteerSchema);
