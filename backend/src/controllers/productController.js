const Product = require('../models/Product');

// ─────────────────────────────────────────
// @desc    Create a new product
// @route   POST /products
// ─────────────────────────────────────────
const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: savedProduct
    });
  } catch (error) {
    // Duplicate productCode
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Product code "${req.body.productCode}" already exists. Use a unique code.`
      });
    }
    // Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(' | ') });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Get all products
// @route   GET /products
// ─────────────────────────────────────────
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Search products by name
// @route   GET /products/search?name=xyz
// ─────────────────────────────────────────
const searchByName = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name || name.trim() === '') {
      return res.status(400).json({ success: false, message: 'Query parameter "name" is required' });
    }
    const products = await Product.find({
      productName: { $regex: name.trim(), $options: 'i' }
    }).sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Filter products by category
// @route   GET /products/category?cat=xyz
// ─────────────────────────────────────────
const filterByCategory = async (req, res) => {
  try {
    const { cat } = req.query;
    if (!cat || cat.trim() === '') {
      return res.status(400).json({ success: false, message: 'Query parameter "cat" is required' });
    }
    const products = await Product.find({
      category: { $regex: cat.trim(), $options: 'i' }
    }).sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Get single product by ID
// @route   GET /products/:id
// ─────────────────────────────────────────
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Update product by ID
// @route   PUT /products/:id
// ─────────────────────────────────────────
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Product code already exists. Use a unique code.'
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(' | ') });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

// ─────────────────────────────────────────
// @desc    Delete product by ID
// @route   DELETE /products/:id
// ─────────────────────────────────────────
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: product
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid product ID format' });
    }
    return res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  searchByName,
  filterByCategory,
  getProductById,
  updateProduct,
  deleteProduct
};
