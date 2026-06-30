import React from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiX } from 'react-icons/fi';
import type { Order } from '@/types';

interface OrderTrackerProps {
  order: Order;
}

const OrderTracker: React.FC<OrderTrackerProps> = ({ order }) => {
  const steps = [
    { status: 'processing', label: 'Order Placed', icon: FiClock },
    { status: 'shipped', label: 'Shipped', icon: FiPackage },
    { status: 'out_for_delivery', label: 'Out for Delivery', icon: FiTruck },
    { status: 'delivered', label: 'Delivered', icon: FiCheckCircle },
  ];

  const statusOrder = ['processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];
  const currentStepIndex = statusOrder.indexOf(order.status);

  if (order.status === 'cancelled') {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiX className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">Order Cancelled</h3>
        <p className="text-gray-500 dark:text-gray-400">This order has been cancelled.</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 rounded-full -z-10" />
        <motion.div
          className="absolute top-5 left-0 h-1 bg-green-500 rounded-full -z-10"
          initial={{ width: '0%' }}
          animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <div key={step.status} className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.15, type: 'spring', stiffness: 200 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isActive
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400'
                } ${isCurrent ? 'ring-4 ring-green-200 dark:ring-green-900/50' : ''}`}
              >
                <Icon className="w-5 h-5" />
              </motion.div>
              <span className={`mt-2 text-xs font-medium text-center max-w-[80px] ${
                isActive ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-500'
              }`}>
                {step.label}
              </span>
              {isCurrent && (
                <motion.span
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 text-xs text-gray-500 dark:text-gray-400"
                >
                  {order.estimatedDelivery && `Est. ${new Date(order.estimatedDelivery).toLocaleDateString()}`}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTracker;
