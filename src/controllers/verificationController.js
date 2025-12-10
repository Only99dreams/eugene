// src/controllers/verificationController.js
const Verification = require('../models/Verification');
const logger = require('../config/logger');

/**
 * @desc    Get all verifications
 * @route   GET /api/verifications
 * @access  Public
 */
exports.getAllVerifications = async (req, res) => {
  try {
    const { page = 1, limit = 50, status } = req.query;

    // Build filter
    const filter = {};
    if (status && ['pending', 'verified', 'fraud', 'failed'].includes(status)) {
      filter.status = status;
    }

    const verifications = await Verification
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean(); // lean() for better performance

    const total = await Verification.countDocuments(filter);

    res.json({
      success: true,
      data: verifications,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    logger.error('Error fetching verifications:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching verifications'
    });
  }
};

/**
 * @desc    Get single verification by ID
 * @route   GET /api/verifications/:id
 * @access  Public
 */
exports.getVerificationById = async (req, res) => {
  try {
    const { id } = req.params;

    const verification = await Verification.findById(id).lean();

    if (!verification) {
      return res.status(404).json({
        success: false,
        message: 'Verification record not found'
      });
    }

    res.json({
      success: true,
      data: verification
    });
  } catch (err) {
    logger.error(`Error fetching verification ${req.params.id}:`, err);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching verification'
    });
  }
};