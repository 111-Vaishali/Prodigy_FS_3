const Product = require('../models/Product');

// @desc    Get all products (with search, filtering, sorting, pagination)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      subcategory,
      minPrice,
      maxPrice,
      sortBy,
      page = 1,
      limit = 10
    } = req.query;

    const query = {};

    // Search by name or description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by subcategory
    if (subcategory) {
      query.subcategory = subcategory;
    }

    // Filter by price
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Build sorting options
    let sort = { createdAt: -1 }; // default: newest first
    if (sortBy) {
      if (sortBy === 'priceAsc') {
        sort = { price: 1 };
      } else if (sortBy === 'priceDesc') {
        sort = { price: -1 };
      } else if (sortBy === 'ratingDesc') {
        sort = { rating: -1 };
      } else if (sortBy === 'newest') {
        sort = { createdAt: -1 };
      }
    }

    // Pagination calculations
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const totalProducts = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    return res.json({
      success: true,
      count: products.length,
      pagination: {
        totalProducts,
        totalPages: Math.ceil(totalProducts / limitNum),
        currentPage: pageNum,
        limit: limitNum
      },
      data: products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      return res.json({
        success: true,
        data: product
      });
    } else {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product (Admin)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      category,
      subcategory,
      brand,
      price,
      discount,
      stock,
      unit,
      badge,
      nutrients
    } = req.body;

    // Handle image file upload or body image string
    let imageUrl = '';
    if (req.file) {
      // Normalize upload paths to be web-accessible URLs
      imageUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      imageUrl = req.body.image;
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please provide a product image (either upload a file or supply an image URL)'
      });
    }

    // Parse nutrients if passed as a JSON string
    let nutrientsObj = {};
    if (nutrients) {
      try {
        nutrientsObj = typeof nutrients === 'string' ? JSON.parse(nutrients) : nutrients;
      } catch (err) {
        nutrientsObj = {};
      }
    }

    const product = new Product({
      name,
      description,
      category,
      subcategory,
      brand,
      image: imageUrl,
      price: Number(price),
      discount: discount ? Number(discount) : 0,
      stock: stock ? Number(stock) : 0,
      unit: unit || '1 unit',
      badge,
      nutrients: nutrientsObj
    });

    const createdProduct = await product.save();
    return res.status(201).json({
      success: true,
      data: createdProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const {
      name,
      description,
      category,
      subcategory,
      brand,
      price,
      discount,
      stock,
      unit,
      badge,
      nutrients
    } = req.body;

    product.name = name !== undefined ? name : product.name;
    product.description = description !== undefined ? description : product.description;
    product.category = category !== undefined ? category : product.category;
    product.subcategory = subcategory !== undefined ? subcategory : product.subcategory;
    product.brand = brand !== undefined ? brand : product.brand;
    product.price = price !== undefined ? Number(price) : product.price;
    product.discount = discount !== undefined ? Number(discount) : product.discount;
    product.stock = stock !== undefined ? Number(stock) : product.stock;
    product.unit = unit !== undefined ? unit : product.unit;
    product.badge = badge !== undefined ? badge : product.badge;

    if (nutrients) {
      try {
        product.nutrients = typeof nutrients === 'string' ? JSON.parse(nutrients) : nutrients;
      } catch (err) {
        // keep old nutrients if json parsing fails
      }
    }

    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      product.image = req.body.image;
    }

    const updatedProduct = await product.save();
    return res.json({
      success: true,
      data: updatedProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.findByIdAndDelete(req.params.id);
      return res.json({
        success: true,
        message: 'Product removed'
      });
    } else {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
