const express = require('express');
const Product = require('../models/Product');
const Category = require('../models/Category');
const { protect, authorize, checkVendorApproval } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/products/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  }
});

// @desc    Get all products (public)
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const filter = { isActive: true, isApproved: true };
    
    // Add category filter if provided
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Add search functionality
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    // Add price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = parseFloat(req.query.maxPrice);
    }

    // Handle sorting
    let sortOptions = { createdAt: -1 }; // Default: newest first
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'createdAt':
          sortOptions = { createdAt: -1 };
          break;
        case '-createdAt':
          sortOptions = { createdAt: 1 };
          break;
        case 'price':
          sortOptions = { price: 1 };
          break;
        case '-price':
          sortOptions = { price: -1 };
          break;
        case 'name':
          sortOptions = { name: 1 };
          break;
        case '-name':
          sortOptions = { name: -1 };
          break;
        default:
          sortOptions = { createdAt: -1 };
      }
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .populate('vendor', 'name businessName')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      products,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products'
    });
  }
});

// @desc    Get vendor's products
// @route   GET /api/products/vendor/my-products
// @access  Private (Vendor only)
router.get('/vendor/my-products', protect, authorize('vendor'), checkVendorApproval, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = { vendor: req.user._id };

    // Add status filter if provided
    if (req.query.status) {
      if (req.query.status === 'active') {
        filter.isActive = true;
      } else if (req.query.status === 'inactive') {
        filter.isActive = false;
      } else if (req.query.status === 'approved') {
        filter.isApproved = true;
      } else if (req.query.status === 'pending') {
        filter.isApproved = false;
      }
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

    // Get stats for the vendor
    const stats = await Product.aggregate([
      { $match: { vendor: req.user._id } },
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          activeProducts: { $sum: { $cond: ['$isActive', 1, 0] } },
          approvedProducts: { $sum: { $cond: ['$isApproved', 1, 0] } },
          totalStock: { $sum: '$stock' },
          averagePrice: { $avg: '$price' }
        }
      }
    ]);

    res.json({
      success: true,
      products,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      },
      stats: stats[0] || {
        totalProducts: 0,
        activeProducts: 0,
        approvedProducts: 0,
        totalStock: 0,
        averagePrice: 0
      }
    });
  } catch (error) {
    console.error('Get vendor products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching your products'
    });
  }
});

// @desc    Get all categories
// @route   GET /api/products/categories/list
// @access  Public
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .populate('subcategories', 'name slug')
      .sort({ sortOrder: 1, name: 1 });

    res.json({
      success: true,
      categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories'
    });
  }
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .populate('vendor', 'name businessName email phone');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      product
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product'
    });
  }
});

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Vendor only)
router.post('/', protect, authorize('vendor'), checkVendorApproval, upload.array('images', 5), async (req, res) => {
  try {
    const {
      name,
      description,
      shortDescription,
      price,
      originalPrice,
      sku,
      category,
      subcategory,
      stock,
      specifications,
      features,
      weight,
      dimensions,
      tags
    } = req.body;

    // Check if SKU already exists
    const existingSKU = await Product.findOne({ sku: sku.toUpperCase() });
    if (existingSKU) {
      return res.status(400).json({
        success: false,
        message: 'Product with this SKU already exists'
      });
    }

    // Process uploaded images
    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach((file, index) => {
        images.push({
          url: `/uploads/products/${file.filename}`,
          alt: `${name} - Image ${index + 1}`,
          isPrimary: index === 0 // First image is primary
        });
      });
    }

    // Parse JSON strings if they exist - guard against empty strings
    const parsedSpecifications = (specifications && specifications.trim()) ? JSON.parse(specifications) : [];
    const parsedFeatures = (features && features.trim()) ? JSON.parse(features) : [];
    const parsedDimensions = (dimensions && dimensions.trim()) ? JSON.parse(dimensions) : {};
    const parsedTags = (tags && tags.trim()) ? JSON.parse(tags) : [];

    const productData = {
      name,
      description,
      shortDescription,
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : null,
      sku: sku.toUpperCase(),
      category,
      subcategory: subcategory || null,
      vendor: req.user._id,
      images,
      specifications: parsedSpecifications,
      features: parsedFeatures,
      stock: parseInt(stock),
      weight: weight ? parseFloat(weight) : null,
      dimensions: parsedDimensions,
      tags: parsedTags,
      isActive: true,
      isApproved: false // Requires admin approval
    };

    const product = await Product.create(productData);

    // Populate the response
    await product.populate([
      { path: 'category', select: 'name slug' },
      { path: 'subcategory', select: 'name slug' },
      { path: 'vendor', select: 'name businessName' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Product created successfully. It will be reviewed by admin.',
      product
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating product'
    });
  }
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Vendor - own products only)
router.put('/:id', protect, authorize('vendor'), checkVendorApproval, upload.array('images', 5), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if vendor owns this product
    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this product'
      });
    }

    // Update fields
    const updateFields = ['name', 'description', 'shortDescription', 'price', 'originalPrice', 
                          'stock', 'specifications', 'features', 'weight', 'dimensions', 'tags', 'isActive'];
    
    updateFields.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'price' || field === 'originalPrice' || field === 'weight') {
          product[field] = req.body[field] ? parseFloat(req.body[field]) : null;
        } else if (field === 'stock') {
          product[field] = parseInt(req.body[field]);
        } else if (field === 'specifications' || field === 'features' || field === 'dimensions' || field === 'tags') {
          product[field] = (req.body[field] && req.body[field].trim()) ? JSON.parse(req.body[field]) : (field === 'dimensions' ? {} : []);
        } else if (field === 'isActive') {
          product[field] = req.body[field] === 'true';
        } else {
          product[field] = req.body[field];
        }
      }
    });

    // Handle new images if uploaded
    if (req.files && req.files.length > 0) {
      const newImages = [];
      req.files.forEach((file, index) => {
        newImages.push({
          url: `/uploads/products/${file.filename}`,
          alt: `${product.name} - Image ${index + 1}`,
          isPrimary: index === 0 && product.images.length === 0 // First image is primary if no existing images
        });
      });
      product.images.push(...newImages);
    }

    // Reset approval status if significant changes made
    if (req.body.name || req.body.description || req.body.price) {
      product.isApproved = false;
    }

    await product.save();

    await product.populate([
      { path: 'category', select: 'name slug' },
      { path: 'subcategory', select: 'name slug' },
      { path: 'vendor', select: 'name businessName' }
    ]);

    res.json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating product'
    });
  }
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Vendor - own products only)
router.delete('/:id', protect, authorize('vendor'), checkVendorApproval, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if vendor owns this product
    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this product'
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting product'
    });
  }
});


module.exports = router;