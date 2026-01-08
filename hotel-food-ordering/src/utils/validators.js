const { body } = require('express-validator');

exports.orderValidation = [
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.menuItem').isMongoId().withMessage('Invalid menu item ID'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('paymentMethod').isIn(['cash', 'card', 'online']).withMessage('Invalid payment method'),
  body('deliveryAddress.street').optional().notEmpty().withMessage('Street is required'),
  body('deliveryAddress.city').optional().notEmpty().withMessage('City is required'),
  body('deliveryAddress.zipCode').optional().notEmpty().withMessage('ZIP code is required'),
];

exports.menuItemValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(['appetizer', 'main_course', 'dessert', 'beverage', 'special']),
  body('preparationTime').isInt({ min: 1 }).withMessage('Preparation time must be at least 1 minute'),
];