// controllers/productController.js
const Product = require('../models/Product');

// GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    return res.json(products);
  } catch (err) {
    return next(err);
  }
};

// GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.json(product);
  } catch (err) {
    return next(err);
  }
};

// (Optional) POST /api/products  — add a product (for learning/testing)
// Send JSON body: { name, description, image, price, countInStock, ... }
const createProduct = async (req, res, next) => {
  try {
    const product = new Product(req.body);
    const created = await product.save();
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

module.exports = { getProducts, getProductById, createProduct };
