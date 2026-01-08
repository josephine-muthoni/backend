const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', menuController.getMenuItems);
router.get('/categories', menuController.getCategories);
router.get('/:id', menuController.getMenuItem);

// Protected routes
router.post(
  '/',
  protect,
  authorize('admin'),
  upload.single('image'),
  menuController.createMenuItem
);

router.put(
  '/:id',
  protect,
  authorize('admin'),
  upload.single('image'),
  menuController.updateMenuItem
);

router.delete(
  '/:id',
  protect,
  authorize('admin'),
  menuController.deleteMenuItem
);

module.exports = router;