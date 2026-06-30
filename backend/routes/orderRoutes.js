const express = require('express');
const { check } = require('express-validator');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  trackOrder,
  getAdminDashboardStats
} = require('../controllers/orderController');

const router = express.Router();

// Public order tracking
router.get('/track/:trackingId', trackOrder);

// Protect all other routes
router.use(protect);

// Admin dashboard statistics (must be placed above /:id to prevent routing clash)
router.get('/admin/stats', admin, getAdminDashboardStats);

router.route('/')
  .post(
    [
      check('shippingAddress', 'Shipping address is required').not().isEmpty(),
      check('shippingAddress.fullName', 'Full name is required').not().isEmpty(),
      check('shippingAddress.phone', 'Phone number is required').not().isEmpty(),
      check('shippingAddress.street', 'Street address is required').not().isEmpty(),
      check('shippingAddress.city', 'City is required').not().isEmpty(),
      check('shippingAddress.state', 'State is required').not().isEmpty(),
      check('shippingAddress.zipCode', 'Zip code is required').not().isEmpty()
    ],
    placeOrder
  )
  .get(getUserOrders);

router.get('/:id', getOrderById);

// Admin update status
router.put('/:id/status', admin, updateOrderStatus);

module.exports = router;
