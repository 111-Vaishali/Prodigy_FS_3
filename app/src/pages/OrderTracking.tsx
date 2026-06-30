import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { trackingOrder } from '@/data/products';
import OrderTracker from '@/components/OrderTracker';

const OrderTracking: React.FC = () => {
  const order = trackingOrder;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Your order <span className="font-semibold text-gray-800 dark:text-white">{order.id}</span> has been confirmed
          </p>
        </motion.div>

        {/* Order Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Order ID</p>
              <p className="text-lg font-bold text-gray-800 dark:text-white">{order.id}</p>
            </div>
            <div className="mt-2 sm:mt-0">
              <p className="text-sm text-gray-500 dark:text-gray-400">Order Date</p>
              <p className="font-medium text-gray-800 dark:text-white">{new Date(order.date).toLocaleDateString()}</p>
            </div>
            <div className="mt-2 sm:mt-0">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Delivery</p>
              <p className="font-medium text-green-600">{new Date(order.estimatedDelivery).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Tracking Timeline */}
          <OrderTracker order={order} />
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6"
        >
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Order Details</h2>

          <div className="space-y-3 mb-6">
            {order.items.map(item => (
              <div key={item.product.id} className="flex items-center space-x-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-800 dark:text-white">{item.product.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.product.unit} x {item.quantity}</p>
                </div>
                <p className="font-semibold text-gray-800 dark:text-white">
                  ₹{(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex justify-between mb-2">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-medium text-gray-800 dark:text-white">₹{order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-500 dark:text-gray-400">Delivery</span>
              <span className="font-medium text-green-600">FREE</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span className="text-gray-800 dark:text-white">Total</span>
              <span className="text-gray-900 dark:text-white">₹{order.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        {/* Delivery Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-8"
        >
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-3">Delivery Address</h2>
          <div className="text-gray-600 dark:text-gray-300">
            <p className="font-medium text-gray-800 dark:text-white">{order.address.fullName}</p>
            <p>{order.address.street}</p>
            <p>{order.address.city}, {order.address.state} {order.address.zipCode}</p>
            <p className="mt-1">{order.address.phone}</p>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/products"
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors text-center"
          >
            Continue Shopping
          </Link>
          <Link
            to="/profile"
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-center"
          >
            View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
