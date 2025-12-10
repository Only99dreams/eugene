const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  userPhoneNumber: { type: String, required: true },
  issue: { type: String, required: true },
  status: { type: String, enum: ['open', 'resolved'], default: 'open' },
  verificationRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Verification' },
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date
});

module.exports = mongoose.model('SupportTicket', ticketSchema);