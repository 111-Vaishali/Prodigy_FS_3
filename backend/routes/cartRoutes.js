const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  syncCart
} = require('../controllers/cartController');

const router = express.Router();

// Protect all cart operations
router.use(protect);

router.post('/sync', syncCart);

router.route('/')
  .get(getCart)
  .post(addToCart)
  .put(updateCartQuantity);

router.delete('/:productId', removeFromCart);

module.exports = router;
