const express = require('express');
const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, adminOnly);

// GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProperties = await Property.countDocuments();
    const pendingProperties = await Property.countDocuments({ status: 'pending' });
    const soldProperties = await Property.countDocuments({ status: 'sold' });
    const totalInquiries = await Inquiry.countDocuments();

    res.json({ totalUsers, totalProperties, pendingProperties, soldProperties, totalInquiries });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/admin/properties - Shows who listed each property & who bought/rented it
router.get('/properties', async (req, res) => {
  try {
    const properties = await Property.find()
      .populate('owner', 'name email phone')
      .populate('buyer', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/admin/properties/:id/status - Approve, reject, or mark as sold/rented
router.patch('/properties/:id/status', async (req, res) => {
  try {
    const { status, buyerId } = req.body;
    const updateData = { status };
    if (buyerId) updateData.buyer = buyerId;

    const property = await Property.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/admin/inquiries - Shows every buyer/renter inquiry & corresponding property owner
router.get('/inquiries', async (req, res) => {
  try {
    const inquiries = await Inquiry.find()
      .populate('property', 'title city purpose price status')
      .populate('sender', 'name email phone')
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;