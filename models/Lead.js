const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String },
  message: { type: String, required: true },
  status: { type: String, enum: ['New', 'Contacted', 'Resolved'], default: 'New' },
  source: { type: String, default: 'Contact Form' } 
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
