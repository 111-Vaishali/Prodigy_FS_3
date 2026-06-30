import React, { useState } from 'react';
import { FiThumbsUp, FiStar } from 'react-icons/fi';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const [helpful, setHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);

  const handleHelpful = () => {
    if (!helpful) {
      setHelpfulCount(helpfulCount + 1);
      setHelpful(true);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <img
            src={review.avatar}
            alt={review.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white text-sm">{review.userName}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <FiStar
              key={i}
              className={`w-4 h-4 ${
                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{review.comment}</p>
      <button
        onClick={handleHelpful}
        className={`flex items-center space-x-1 text-sm transition-colors ${
          helpful
            ? 'text-green-600 dark:text-green-400'
            : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
        }`}
      >
        <FiThumbsUp className={`w-4 h-4 ${helpful ? 'fill-current' : ''}`} />
        <span>Helpful ({helpfulCount})</span>
      </button>
    </div>
  );
};

export default ReviewCard;
