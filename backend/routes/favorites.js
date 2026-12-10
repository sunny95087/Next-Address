const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/favorites - Get user's saved properties
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'favorites',
      populate: { path: 'owner', select: 'name email phone' }
    });
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/favorites/toggle/:propertyId - Add or remove from favorites
router.post('/toggle/:propertyId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const propId = req.params.propertyId;

    const index = user.favorites.indexOf(propId);
    if (index === -1) {
      user.favorites.push(propId);
    } else {
      user.favorites.splice(index, 1);
    }

    await user.save();
    res.json({ favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
