const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  phone: { type: String, default: '+91 8400210006' },
  email: { type: String, default: 'info@globehaulers.in' },
  address: { type: String, default: '1/1063 Ratan Khand, Sharda Nagar Yojana, Lucknow, 226002' },
  instagram: { type: String, default: 'https://instagram.com/globehaulers' },
  facebook: { type: String, default: 'https://facebook.com/globehaulers' },
  metaTitle: { type: String, default: 'Globe Haulers - Premium Luxury Luggage & Trolley Bags' },
  metaDescription: { type: String, default: 'Discover the ultimate collection of premium polycarbonate trolley bags.' },
  emailAlerts: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);
