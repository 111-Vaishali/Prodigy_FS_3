const express = require('express');
const { check } = require('express-validator');
const { protect } = require('../middleware/authMiddleware');
const {
  getProductReviews,
  addReview,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

const router = express.Router();

// Public route to get product reviews
router.get('/product/:productId', getProductReviews);

// Protected routes below
router.use(protect);

router.post(
  '/',
  [
    check('productId', 'Product ID is required').not().isEmpty(),
    check('rating', 'Rating is required and must be between 1 and 5').isInt({ min: 1, max: 5 }),
    check('comment', 'Comment text is required').not().isEmpty()
  ],
  addReview
);

router.put(
  '/:id',
  [
    check('rating', 'Rating must be an integer between 1 and 5').optional().isInt({ min: 1, max: 5 }),
    check('comment', 'Comment text is required').optional().not().isEmpty()
  ],
  updateReview
);

router.delete('/:id', deleteReview);

module.exports = router;
