const express = require('express');
const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/inquiries - Send inquiry & optional property visit request
router.post('/', protect, async (req, res) => {
  try {
    const { propertyId, senderName, senderPhone, message, visitDate, visitTime } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const inquiry = await Inquiry.create({
      property: property._id,
      sender: req.user._id,
      owner: property.owner,
      senderName: senderName || req.user.name,
      senderPhone: senderPhone || req.user.phone,
      message,
      visitDate: visitDate || '',
      visitTime: visitTime || '',
      visitStatus: visitDate ? 'Requested' : 'None'
    });

    res.status(201).json(inquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/inquiries/received - Owner views received inquiries & visit requests
router.get('/received', protect, async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ owner: req.user._id })
      .populate('property', 'title city price')
      .sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/inquiries/sent - Buyer views their own sent inquiries & visit confirmations
router.get('/sent', protect, async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ sender: req.user._id })
      .populate('property', 'title city locality price')
      .populate('owner', 'name phone')
      .sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/inquiries/:id/visit - Owner confirms or declines a scheduled visit
router.patch('/:id/visit', protect, async (req, res) => {
  try {
    const { visitStatus } = req.body; // 'Confirmed' or 'Declined'
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });

    if (inquiry.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    inquiry.visitStatus = visitStatus;
    await inquiry.save();
    res.json(inquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;