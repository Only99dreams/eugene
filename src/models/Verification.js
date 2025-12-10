const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
  userPhoneNumber: { type: String, required: true },
  receiptText: { type: String, required: true },
  extractedData: {
    amount: Number,
    reference: String,
    bank: String,
    date: Date
  },
  aiFraudResult: {
    isFraud: Boolean,
    confidence: Number,
    reasons: [String]
  },
  bankVerification: {
    success: Boolean,
    provider: String,
    rawResponse: mongoose.Schema.Types.Mixed
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'fraud', 'failed'],
    default: 'pending'
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Verification', verificationSchema);