const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  colors: [{ type: String }],
  sizes: [{ type: String }],
  images: [{ type: String }], 
  features: [{ type: String }],
  specs: { type: Map, of: String }, 
  stock: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Draft', 'Archived'], default: 'Active' },
  flipkartLink: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
