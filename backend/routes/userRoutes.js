const express = require('express');
const { check } = require('express-validator');
const {
  getUserProfile,
  updateUserProfile,
  addAddress,
  deleteAddress
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protect middleware to all routes
router.use(protect);

router.get('/profile', getUserProfile);

router.put(
  '/profile',
  [
    check('email', 'Please include a valid email').optional().isEmail(),
    check('password', 'Password must be 6 or more characters').optional().isLength({ min: 6 })
  ],
  updateUserProfile
);

router.post(
  '/addresses',
  [
    check('fullName', 'Full name is required').not().isEmpty(),
    check('phone', 'Phone number is required').not().isEmpty(),
    check('street', 'Street address is required').not().isEmpty(),
    check('city', 'City is required').not().isEmpty(),
    check('state', 'State is required').not().isEmpty(),
    check('zipCode', 'Zip code is required').not().isEmpty()
  ],
  addAddress
);

router.delete('/addresses/:id', deleteAddress);

module.exports = router;
