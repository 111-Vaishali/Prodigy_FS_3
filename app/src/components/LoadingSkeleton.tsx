import React from 'react';

export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-pulse">
    <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-700" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-3.5 h-3.5 bg-gray-200 dark:bg-gray-700 rounded-full" />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-16" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-12" />
      </div>
    </div>
  </div>
);

export const ProductDetailSkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl" />
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        <div className="flex items-center space-x-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" />
          ))}
        </div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/6" />
        </div>
        <div className="flex items-center space-x-4 pt-4">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-32" />
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-full" />
        </div>
      </div>
    </div>
  </div>
);

export const CartItemSkeleton: React.FC = () => (
  <div className="animate-pulse flex items-center space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl">
    <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
    </div>
    <div className="w-24 h-8 bg-gray-200 dark:bg-gray-700 rounded" />
    <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded" />
  </div>
);

export const TestimonialSkeleton: React.FC = () => (
  <div className="animate-pulse bg-white dark:bg-gray-800 rounded-xl p-6 space-y-4">
    <div className="flex items-center space-x-3">
      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full" />
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/6" />
    </div>
  </div>
);

export const CategorySkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-700 rounded-xl" />
  </div>
);

export const OrderCardSkeleton: React.FC = () => (
  <div className="animate-pulse bg-white dark:bg-gray-800 rounded-xl p-6 space-y-4">
    <div className="flex items-center justify-between">
      <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-32" />
      <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-20" />
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
    </div>
    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-full" />
  </div>
);
