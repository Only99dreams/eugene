// src/routes/verification.js
const express = require('express');
const router = express.Router();
const verificationController = require('../controllers/verificationController');

/**
 * @route   GET /api/verifications
 * @desc    Get all payment verifications (paginated)
 * @access  Public (but protected by adminAuth in admin routes)
 */
router.get('/', verificationController.getAllVerifications);

/**
 * @route   GET /api/verifications/:id
 * @desc    Get a single verification by ID
 * @access  Public
 */
router.get('/:id', verificationController.getVerificationById);

module.exports = router;