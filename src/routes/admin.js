const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);
router.get('/verifications', adminController.getVerifications);
router.get('/tickets', adminController.getTickets);
router.post('/tickets/:id/resolve', adminController.resolveTicket);
router.get('/verifications/:id', adminController.getVerificationById);

module.exports = router;