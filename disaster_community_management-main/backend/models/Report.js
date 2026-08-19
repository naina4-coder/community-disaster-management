const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  type: { type: String, enum: ['sos','info','safe_zone','hazard'], default: 'info' },
  message: { type: String },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number] } // [lng, lat]
  },
  reporterName: String,
  createdAt: { type: Date, default: Date.now }
});

ReportSchema.index({ location: '2dsphere' });
module.exports = mongoose.model('Report', ReportSchema);
