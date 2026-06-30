import React from 'react';
import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2, FiHeart } from 'react-icons/fi';
import type { CartItem as CartItemType } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { showToast } = useToast();
  const { product, quantity } = item;

  const handleMoveToWishlist = () => {
    addToWishlist(product);
    removeFromCart(product.id);
    showToast(`${product.name} moved to wishlist!`, 'success');
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
      {/* Product Image */}
      <Link to={`/products/${product.id}`} className="flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base hover:text-green-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{product.category} | {product.unit}</p>
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">₹{(product.price * quantity).toFixed(2)}</span>
          <span className="text-sm text-gray-400 line-through">₹{(product.originalPrice * quantity).toFixed(2)}</span>
          <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
          </span>
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg">
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg transition-colors"
            disabled={quantity <= 1}
          >
            <FiMinus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          <span className="px-3 py-1 text-sm font-medium text-gray-800 dark:text-white min-w-[2rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg transition-colors"
            disabled={quantity >= product.stock}
          >
            <FiPlus className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-1">
          <button
            onClick={handleMoveToWishlist}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            title="Move to Wishlist"
          >
            <FiHeart className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              removeFromCart(product.id);
              showToast(`${product.name} removed from cart`, 'info');
            }}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            title="Remove from Cart"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItemComponent;
