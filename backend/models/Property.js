const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    purpose: { type: String, enum: ['Sale', 'Rent'], required: true },
    type: { type: String, enum: ['Apartment', 'Villa', 'Plot', 'Commercial'], required: true },
    city: { type: String, required: true, trim: true },
    locality: { type: String, required: true, trim: true },
    latitude: { type: Number, default: 28.6139 },
    longitude: { type: Number, default: 77.2090 },
    bhk: { type: Number, default: 2 },
    areaSqft: { type: Number, required: true },
    imageUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
    },
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'sold'], default: 'approved' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Property', propertySchema);