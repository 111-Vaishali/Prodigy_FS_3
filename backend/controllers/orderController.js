const mongoose = require('mongoose');
const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');

// Helper to generate tracking ID
const generateTrackingId = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `LM-${dateStr}-${randomSuffix}`;
};

// @desc    Place a new order (Checkout)
// @route   POST /api/orders
// @access  Private
const placeOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { shippingAddress, paymentMethod = 'COD', products: bodyProducts } = req.body;

    let productsList = [];
    let isDirectOrder = false;

    if (bodyProducts && Array.isArray(bodyProducts) && bodyProducts.length > 0) {
      productsList = bodyProducts;
      isDirectOrder = true;
    } else {
      // Get user cart
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart && cart.products && cart.products.length > 0) {
        productsList = cart.products.map(p => ({
          productId: p.productId,
          quantity: p.quantity
        }));
      }
    }

    if (productsList.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your cart is empty. Add products before placing an order.'
      });
    }

    const orderProducts = [];
    let totalAmount = 0;

    // Verify stock and fetch prices
    for (const item of productsList) {
      let product = null;

      // Check if productId is a valid MongoDB ObjectId
      if (item.productId && mongoose.Types.ObjectId.isValid(item.productId)) {
        product = await Product.findById(item.productId);
      }

      // Fallback search by unique name
      if (!product && item.name) {
        product = await Product.findOne({ name: item.name });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product "${item.name || item.productId}" no longer exists`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for product "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`
        });
      }

      orderProducts.push({
        productId: product._id,
        quantity: item.quantity,
        price: product.price // Frozen price at purchase time
      });

      totalAmount += product.price * item.quantity;
    }

    // Deduct stock
    for (const item of orderProducts) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    // Create tracking ID
    const trackingId = generateTrackingId();

    // Create order
    const order = await Order.create({
      userId: req.user._id,
      products: orderProducts,
      totalAmount: Number(totalAmount.toFixed(2)),
      shippingAddress,
      paymentMethod,
      orderStatus: 'Pending',
      trackingId,
      orderDate: new Date()
    });

    // Clear cart in DB if not direct order
    if (!isDirectOrder) {
      const cart = await Cart.findOne({ userId: req.user._id });
      if (cart) {
        cart.products = [];
        cart.totalPrice = 0;
        await cart.save();
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.productId')
      .sort({ orderDate: -1 });

    return res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('products.productId');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check permissions (User matches or User is Admin)
    if (order.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You are not authorized to view this order'
      });
    }

    return res.json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const validStatuses = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Please provide a valid status: ${validStatuses.join(', ')}`
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.orderStatus = status;
    await order.save();

    return res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Track order via tracking ID
// @route   GET /api/orders/track/:trackingId
// @access  Public (or Private)
const trackOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ trackingId: req.params.trackingId })
      .populate('products.productId', 'name image category');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'No order found with this tracking ID'
      });
    }

    return res.json({
      success: true,
      data: {
        trackingId: order.trackingId,
        orderStatus: order.orderStatus,
        orderDate: order.orderDate,
        totalAmount: order.totalAmount,
        products: order.products,
        shippingAddress: {
          city: order.shippingAddress.city,
          state: order.shippingAddress.state
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics (Admin)
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    // Sum of delivered orders totalAmount
    const revenueResult = await Order.aggregate([
      { $match: { orderStatus: 'Delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
    ]);

    const totalRevenue = revenueResult.length > 0 ? Number(revenueResult[0].totalRevenue.toFixed(2)) : 0;

    // Get 5 most recent orders with user details
    const recentOrders = await Order.find()
      .populate('userId', 'name email')
      .sort({ orderDate: -1 })
      .limit(5);

    return res.json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        recentOrders
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  trackOrder,
  getAdminDashboardStats
};
