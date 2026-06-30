const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a product description']
  },
  category: {
    type: String,
    required: [true, 'Please add a product category']
  },
  subcategory: {
    type: String
  },
  brand: {
    type: String
  },
  image: {
    type: String,
    required: [true, 'Please add a product image URL']
  },
  price: {
    type: Number,
    required: [true, 'Please add a product price'],
    min: [0, 'Price must be positive']
  },
  discount: {
    type: Number,
    default: 0 // Discounted amount or original price offset
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock count'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  },
  reviewsCount: {
    type: Number,
    default: 0
  },
  unit: {
    type: String,
    default: '1 unit'
  },
  badge: {
    type: String
  },
  nutrients: {
    calories: String,
    protein: String,
    carbs: String,
    fiber: String,
    fat: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
