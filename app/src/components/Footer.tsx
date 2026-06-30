import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-2xl font-bold">LocalMart</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted local grocery store. Fresh produce, quality products, and fast delivery right to your doorstep.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <FiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <FiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <FiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Products</Link></li>
              <li><Link to="/cart" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Shopping Cart</Link></li>
              <li><Link to="/wishlist" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Wishlist</Link></li>
              <li><Link to="/profile" className="text-gray-400 hover:text-green-400 transition-colors text-sm">My Account</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/products?category=Fresh+Fruits" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Fresh Fruits</Link></li>
              <li><Link to="/products?category=Vegetables" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Vegetables</Link></li>
              <li><Link to="/products?category=Dairy+%26+Eggs" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Dairy & Eggs</Link></li>
              <li><Link to="/products?category=Bakery" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Bakery</Link></li>
              <li><Link to="/products?category=Beverages" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Beverages</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <FiMapPin className="w-5 h-5 flex-shrink-0 text-green-500" />
                <span>123 Grocery Street, Market District, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <FiPhone className="w-5 h-5 flex-shrink-0 text-green-500" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <FiMail className="w-5 h-5 flex-shrink-0 text-green-500" />
                <span>support@localmart.com</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            &copy; 2024 LocalMart. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <Link to="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms of Service</Link>
            <Link to="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
