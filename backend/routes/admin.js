const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');
const AuditLog = require('../models/AuditLog');

const router = express.Router();

// All routes here require admin
router.use(protect, authorize('admin'));

// GET /api/admin/stats - high-level platform stats
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, vendorsPending, totalProducts, productsPending] = await Promise.all([
      User.countDocuments({}),
      User.countDocuments({ role: 'vendor', isApproved: false }),
      Product.countDocuments({}),
      Product.countDocuments({ isApproved: false }),
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        vendorsPending,
        totalProducts,
        productsPending,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

// GET /api/admin/vendors/pending - list pending vendors
router.get('/vendors/pending', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const filter = { role: 'vendor', isApproved: false };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { businessName: { $regex: search, $options: 'i' } },
      ];
    }

    const [vendors, total] = await Promise.all([
      User.find(filter)
        .select('name email businessName businessDescription createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter),
    ]);

    res.json({
      success: true,
      vendors,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch vendors' });
  }
});

// PUT /api/admin/vendors/:id/approve - approve vendor
router.put('/vendors/:id/approve', async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    vendor.isApproved = true;
    await vendor.save();
    await AuditLog.create({
      actor: req.user._id,
      action: 'vendor.approve',
      targetType: 'User',
      targetId: vendor._id,
      metadata: { email: vendor.email, name: vendor.name }
    });
    res.json({ success: true, message: 'Vendor approved', vendor: { id: vendor._id, isApproved: vendor.isApproved } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to approve vendor' });
  }
});

// PUT /api/admin/vendors/:id/reject - reject vendor (simple: set flag false, optionally delete)
router.put('/vendors/:id/reject', async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ success: false, message: 'Vendor not found' });
    }
    // Basic rejection: keep account but mark not approved
    vendor.isApproved = false;
    await vendor.save();
    await AuditLog.create({
      actor: req.user._id,
      action: 'vendor.reject',
      targetType: 'User',
      targetId: vendor._id,
      metadata: { email: vendor.email, name: vendor.name }
    });
    res.json({ success: true, message: 'Vendor rejected', vendor: { id: vendor._id, isApproved: vendor.isApproved } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reject vendor' });
  }
});

// GET /api/admin/products/pending - list pending products for review
router.get('/products/pending', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const filter = { isApproved: false };
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }
    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('vendor', 'name businessName')
        .select('name sku price stock vendor createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Product.countDocuments(filter),
    ]);
    res.json({
      success: true,
      products,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
});

// PUT /api/admin/products/:id/approve - approve product
router.put('/products/:id/approve', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    product.isApproved = true;
    await product.save();
    await AuditLog.create({
      actor: req.user._id,
      action: 'product.approve',
      targetType: 'Product',
      targetId: product._id,
      metadata: { name: product.name, sku: product.sku }
    });
    res.json({ success: true, message: 'Product approved', product: { id: product._id, isApproved: product.isApproved } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to approve product' });
  }
});

// PUT /api/admin/products/:id/reject - reject product
router.put('/products/:id/reject', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    product.isApproved = false;
    await product.save();
    await AuditLog.create({
      actor: req.user._id,
      action: 'product.reject',
      targetType: 'Product',
      targetId: product._id,
      metadata: { name: product.name, sku: product.sku }
    });
    res.json({ success: true, message: 'Product rejected', product: { id: product._id, isApproved: product.isApproved } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reject product' });
  }
});

module.exports = router;


