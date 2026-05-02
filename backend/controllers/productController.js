const Product = require("../models/Product");

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      status,
      stockStatus,
      page = 1,
      limit = 10,
      sort = "-createdAt",
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { sku: { $regex: search, $options: "i" } },
        { supplier: { $regex: search, $options: "i" } },
      ];
    }
    if (category) query.category = category;
    if (status) query.status = status;

    const skip = (page - 1) * limit;
    let products = await Product.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Filter by stockStatus virtual
    if (stockStatus) {
      products = products.filter((p) => p.stockStatus === stockStatus);
    }

    const total = await Product.countDocuments(query);

    // Stats
    const allProducts = await Product.find();
    const totalValue = allProducts.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    const lowStock = allProducts.filter(
      (p) => p.quantity > 0 && p.quantity <= p.threshold
    ).length;
    const outOfStock = allProducts.filter((p) => p.quantity === 0).length;

    res.json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      stats: {
        totalProducts: allProducts.length,
        totalValue: totalValue.toFixed(2),
        lowStock,
        outOfStock,
      },
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Update stock quantity
// @route   PATCH /api/products/:id/stock
const updateStock = async (req, res, next) => {
  try {
    const { quantity, operation } = req.body; // operation: 'add' | 'subtract' | 'set'

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (operation === "add") product.quantity += quantity;
    else if (operation === "subtract") {
      if (product.quantity < quantity) {
        return res
          .status(400)
          .json({ success: false, message: "Insufficient stock" });
      }
      product.quantity -= quantity;
    } else {
      product.quantity = quantity;
    }

    await product.save();
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
};
