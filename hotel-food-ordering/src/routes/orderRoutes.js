const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

// User routes
router.post('/', protect, orderController.createOrder);
router.get('/my-orders', protect, orderController.getMyOrders);
router.get('/:id', protect, orderController.getOrder);
router.put('/:id/cancel', protect, orderController.cancelOrder);

// Admin/Staff routes
router.get(
  '/',
  protect,
  authorize('admin', 'kitchen_staff', 'delivery_person'),
  orderController.getAllOrders
);

router.put(
  '/:id/status',
  protect,
  authorize('admin', 'kitchen_staff', 'delivery_person'),
  orderController.updateOrderStatus
);

module.exports = router;