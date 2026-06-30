import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Category } from '@/types';
import { FiArrowRight } from 'react-icons/fi';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        to={`/products?category=${encodeURIComponent(category.name)}`}
        className="group block relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-lg mb-1">{category.name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-white/80 text-sm">{category.itemCount} items</span>
            <span className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-green-500 transition-colors">
              <FiArrowRight className="w-4 h-4 text-white" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
