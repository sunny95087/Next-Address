const express = require('express');
const Property = require('../models/Property');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Helper: Auto-fetch latitude & longitude from OpenStreetMap Nominatim API
async function geocodeAddress(locality, city) {
  const queries = [`${locality}, ${city}, India`, `${city}, India`];
  for (const q of queries) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
      const response = await fetch(url, {
        headers: { 'User-Agent': 'EstateHub-RealEstatePortal/1.0' }
      });
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return {
          latitude: parseFloat(data[0].lat),
          longitude: parseFloat(data[0].lon)
        };
      }
    } catch (err) {
      console.error('Geocoding lookup failed for:', q, err.message);
    }
  }
  return { latitude: 28.6139, longitude: 77.2090 }; // Fallback: New Delhi
}

// GET /api/properties - Multi-criteria filter, sorting & pagination
router.get('/', async (req, res) => {
  try {
    const { search, purpose, type, bhk, minPrice, maxPrice, sort, page = 1, limit = 9 } = req.query;
    const query = { status: 'approved' };

    if (search) {
      query.$or = [
        { city: { $regex: search, $options: 'i' } },
        { locality: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } }
      ];
    }
    if (purpose) query.purpose = purpose;
    if (type) query.type = type;
    if (bhk) query.bhk = Number(bhk);

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));
    const skip = (pageNum - 1) * limitNum;

    const [properties, totalCount] = await Promise.all([
      Property.find(query)
        .populate('owner', 'name email phone')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum),
      Property.countDocuments(query)
    ]);

    res.json({
      properties,
      currentPage: pageNum,
      totalPages: Math.ceil(totalCount / limitNum) || 1,
      totalCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/properties/my-listings - Logged-in owner's properties
router.get('/my-listings', protect, async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/properties/:id
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('owner', 'name email phone');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/properties - Create property with automatic geocoding & instant approval
router.post('/', protect, async (req, res) => {
  try {
    const { locality, city } = req.body;
    const coords = await geocodeAddress(locality, city);

    const property = await Property.create({
      ...req.body,
      latitude: req.body.latitude || coords.latitude,
      longitude: req.body.longitude || coords.longitude,
      owner: req.user._id,
      status: 'approved'
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/properties/:id - Owner or Admin edits an existing property listing
router.put('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this listing' });
    }

    const allowedFields = [
      'title',
      'description',
      'price',
      'purpose',
      'type',
      'city',
      'locality',
      'bhk',
      'areaSqft',
      'imageUrl'
    ];

    // Allow Admin to change listing status if needed (e.g., approved, sold, rejected)
    if (req.user.role === 'admin' && req.body.status !== undefined) {
      property.status = req.body.status;
    }

    // Re-geocode if city or locality changed
    if (
      (req.body.city && req.body.city !== property.city) ||
      (req.body.locality && req.body.locality !== property.locality)
    ) {
      const coords = await geocodeAddress(
        req.body.locality || property.locality,
        req.body.city || property.city
      );
      property.latitude = coords.latitude;
      property.longitude = coords.longitude;
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        property[field] = req.body[field];
      }
    });

    const updated = await property.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/properties/:id - Owner or Admin deletes any listing
router.delete('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await property.deleteOne();
    res.json({ message: 'Property removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;