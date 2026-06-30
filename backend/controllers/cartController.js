const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper function to calculate cart total
const calculateCartTotal = async (cart) => {
  let totalPrice = 0;
  for (const item of cart.products) {
    const product = await Product.findById(item.productId);
    if (product) {
      totalPrice += product.price * item.quantity;
    }
  }
  cart.totalPrice = Number(totalPrice.toFixed(2));
  return cart;
};

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id }).populate('products.productId');

    if (!cart) {
      // Create empty cart if it doesn't exist
      cart = await Cart.create({
        userId: req.user._id,
        products: [],
        totalPrice: 0
      });
    }

    return res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add product to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    // Verify product exists and has stock
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        products: []
      });
    }

    // Check if product is already in cart
    const productIndex = cart.products.findIndex(
      item => item.productId.toString() === productId
    );

    if (productIndex > -1) {
      // Increment quantity
      cart.products[productIndex].quantity += Number(quantity);
    } else {
      // Add new item
      cart.products.push({ productId, quantity: Number(quantity) });
    }

    // Calculate total price and save
    cart = await calculateCartTotal(cart);
    await cart.save();

    // Populate product details for response
    await cart.populate('products.productId');

    return res.json({
      success: true,
      message: 'Product added to cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart product quantity
// @route   PUT /api/cart
// @access  Private
const updateCartQuantity = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Product ID and quantity are required'
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const productIndex = cart.products.findIndex(
      item => item.productId.toString() === productId
    );

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in cart'
      });
    }

    const qty = Number(quantity);
    if (qty <= 0) {
      // Remove product if quantity is 0 or less
      cart.products.splice(productIndex, 1);
    } else {
      // Update quantity
      cart.products[productIndex].quantity = qty;
    }

    cart = await calculateCartTotal(cart);
    await cart.save();

    await cart.populate('products.productId');

    return res.json({
      success: true,
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove product from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.products = cart.products.filter(
      item => item.productId.toString() !== productId
    );

    cart = await calculateCartTotal(cart);
    await cart.save();

    await cart.populate('products.productId');

    return res.json({
      success: true,
      message: 'Product removed from cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Sync guest/local cart with user cart
// @route   POST /api/cart/sync
// @access  Private
const syncCart = async (req, res, next) => {
  try {
    const { products } = req.body;

    if (!products || !Array.isArray(products)) {
      return res.status(400).json({ success: false, message: 'Products array is required' });
    }

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        products: [],
        totalPrice: 0
      });
    }

    cart.products = [];

    for (const item of products) {
      let product = null;
      if (item.productId && mongoose.Types.ObjectId.isValid(item.productId)) {
        product = await Product.findById(item.productId);
      }
      if (!product && item.name) {
        product = await Product.findOne({ name: item.name });
      }

      if (product) {
        cart.products.push({
          productId: product._id,
          quantity: item.quantity || 1
        });
      }
    }

    cart = await calculateCartTotal(cart);
    await cart.save();
    await cart.populate('products.productId');

    return res.json({
      success: true,
      message: 'Cart synchronized successfully',
      data: cart
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  syncCart
};
