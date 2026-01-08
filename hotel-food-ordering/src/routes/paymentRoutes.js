const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Public route for webhook (no authentication needed)
router.post('/webhook', express.raw({ type: 'application/json' }), paymentController.handleWebhook);

// Protected routes
router.post('/create-payment-intent', protect, paymentController.createPaymentIntent);
router.get('/history', protect, paymentController.getPaymentHistory);

module.exports = router;