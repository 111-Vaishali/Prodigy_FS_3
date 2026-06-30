import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiShoppingBag, FiMapPin, FiLogOut, FiEdit2, FiPackage, FiTruck, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { sampleUser } from '@/data/products';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('profile');

  const displayUser = user || sampleUser;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <FiCheckCircle className="w-4 h-4 text-green-500" />;
      case 'shipped': return <FiTruck className="w-4 h-4 text-blue-500" />;
      case 'out_for_delivery': return <FiPackage className="w-4 h-4 text-orange-500" />;
      case 'processing': return <FiClock className="w-4 h-4 text-yellow-500" />;
      default: return <FiXCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'shipped': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'out_for_delivery': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400';
      case 'processing': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      default: return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
            <img
              src={displayUser.avatar}
              alt={displayUser.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-green-100 dark:border-green-900"
            />
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{displayUser.name}</h1>
              <p className="text-gray-500 dark:text-gray-400 mb-1">{displayUser.email}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{displayUser.phone}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <FiLogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-1 mb-6">
          {[
            { key: 'profile', label: 'Profile', icon: FiUser },
            { key: 'orders', label: 'Orders', icon: FiShoppingBag },
            { key: 'addresses', label: 'Addresses', icon: FiMapPin },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-green-600 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white">Personal Information</h2>
              <button className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm">
                <FiEdit2 className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Full Name</label>
                <p className="text-gray-800 dark:text-white font-medium">{displayUser.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</label>
                <p className="text-gray-800 dark:text-white font-medium">{displayUser.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</label>
                <p className="text-gray-800 dark:text-white font-medium">{displayUser.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Member Since</label>
                <p className="text-gray-800 dark:text-white font-medium">January 2024</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Account Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">{displayUser.orders.length}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {displayUser.orders.filter(o => o.status === 'delivered').length}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">
                    {displayUser.orders.filter(o => o.status === 'processing' || o.status === 'shipped').length}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">In Progress</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">{displayUser.addresses.length}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Saved Addresses</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {displayUser.orders.map(order => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Order ID</p>
                    <p className="font-bold text-gray-800 dark:text-white">{order.id}</p>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                    <p className="font-medium text-gray-800 dark:text-white">{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex items-center space-x-2">
                    {getStatusIcon(order.status)}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.map(item => (
                    <div key={item.product.id} className="flex items-center space-x-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800 dark:text-white">{item.product.name}</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white">
                        ₹{(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Total: </span>
                    <span className="font-bold text-gray-800 dark:text-white">₹{order.total.toFixed(2)}</span>
                  </div>
                  <Link
                    to="/order-tracking"
                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                  >
                    Track Order
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Addresses Tab */}
        {activeTab === 'addresses' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {displayUser.addresses.map(address => (
              <div
                key={address.id}
                className={`bg-white dark:bg-gray-800 rounded-xl border p-6 ${
                  address.isDefault
                    ? 'border-green-500 ring-1 ring-green-500'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <FiMapPin className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                      {address.isDefault ? 'Default Address' : 'Address'}
                    </h3>
                  </div>
                  {address.isDefault && (
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium rounded">
                      Default
                    </span>
                  )}
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                  <p className="font-medium text-gray-800 dark:text-white">{address.fullName}</p>
                  <p>{address.street}</p>
                  <p>{address.city}, {address.state} {address.zipCode}</p>
                  <p className="mt-2">{address.phone}</p>
                </div>
                <div className="flex space-x-2 mt-4">
                  <button className="flex items-center space-x-1 text-sm text-green-600 hover:text-green-700">
                    <FiEdit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Add New Address Card */}
            <button className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:border-green-500 hover:text-green-600 transition-colors min-h-[200px]">
              <FiMapPin className="w-8 h-8 mb-2" />
              <span className="font-medium">Add New Address</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Profile;
