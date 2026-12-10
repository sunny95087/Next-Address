const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderName: { type: String, required: true },
    senderPhone: { type: String, required: true },
    message: { type: String, required: true },
    visitDate: { type: String, default: '' },
    visitTime: { type: String, default: '' },
    visitStatus: {
      type: String,
      enum: ['None', 'Requested', 'Confirmed', 'Declined'],
      default: 'None'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);