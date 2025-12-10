// controllers/adminController.js
const Verification = require('../models/Verification');
const SupportTicket = require('../models/SupportTicket');

// Get last 100 verifications
exports.getVerifications = async (req, res) => {
  try {
    const verifications = await Verification.find()
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(verifications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all support tickets with verification info
exports.getTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find()
      .populate('verificationRef')
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Resolve a ticket by ID
exports.resolveTicket = async (req, res) => {
  const { id } = req.params;
  try {
    const ticket = await SupportTicket.findByIdAndUpdate(
      id,
      { status: 'resolved', resolvedAt: new Date() },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json({ success: true, ticket });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get a single verification by ID
exports.getVerificationById = async (req, res) => {
  const { id } = req.params;
  try {
    const verification = await Verification.findById(id);
    if (!verification) {
      return res.status(404).json({ error: 'Verification not found' });
    }
    res.json(verification);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
