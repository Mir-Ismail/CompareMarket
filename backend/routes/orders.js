const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

// POST /api/orders - Create new order
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, billingAddress, paymentMethod, customerNotes } = req.body;

    // Validate required fields
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    if (!shippingAddress || !billingAddress || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Shipping address, billing address, and payment method are required'
      });
    }

    // Validate and fetch product details
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId)
        .populate('vendor', 'name businessName');
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${item.productId} not found`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
        });
      }

      const orderItem = {
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        vendor: product.vendor._id
      };

      orderItems.push(orderItem);
      subtotal += product.price * item.quantity;
    }

    // Create order
    const order = new Order({
      customer: req.user.id,
      items: orderItems,
      shippingAddress,
      billingAddress,
      paymentMethod,
      customerNotes: customerNotes || ''
    });

    // Calculate totals and organize by vendor
    order.calculateTotals();
    order.organizeByVendor();

    await order.save();

    // Update product stock
    for (const item of items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } }
      );
    }

    // Populate order details for response
    await order.populate([
      { path: 'customer', select: 'name email' },
      { path: 'items.product', select: 'name slug images' },
      { path: 'items.vendor', select: 'name businessName' },
      { path: 'vendors.vendor', select: 'name businessName' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });

  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
});

// GET /api/orders - Get orders (role-based)
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const user = req.user;

    let query = {};
    
    // Role-based filtering
    if (user.role === 'buyer') {
      query.customer = user.id;
    } else if (user.role === 'vendor') {
      query['vendors.vendor'] = user.id;
    }
    // Admin can see all orders (no additional filtering)

    // Status filtering
    if (status && status !== 'all') {
      query.status = status;
    }

    // Search filtering
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { 'shippingAddress.name': { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const orders = await Order.find(query)
      .populate([
        { path: 'customer', select: 'name email' },
        { path: 'items.product', select: 'name slug images' },
        { path: 'items.vendor', select: 'name businessName' },
        { path: 'vendors.vendor', select: 'name businessName' }
      ])
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalOrders = await Order.countDocuments(query);
    const totalPages = Math.ceil(totalOrders / parseInt(limit));

    res.json({
      success: true,
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalOrders,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error.message
    });
  }
});

// GET /api/orders/stats - Get order statistics
router.get('/stats', protect, async (req, res) => {
  try {
    const user = req.user;
    let vendorId = null;

    if (user.role === 'vendor') {
      vendorId = user.id;
    }

    const stats = await Order.getStats(vendorId);

    res.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching order stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order statistics',
      error: error.message
    });
  }
});

// GET /api/orders/:id - Get specific order
router.get('/:id', protect, async (req, res) => {
  try {
    const orderId = req.params.id;
    const user = req.user;

    let query = { _id: orderId };

    // Role-based access control
    if (user.role === 'buyer') {
      query.customer = user.id;
    } else if (user.role === 'vendor') {
      query['vendors.vendor'] = user.id;
    }
    // Admin can access any order

    const order = await Order.findOne(query)
      .populate([
        { path: 'customer', select: 'name email phone' },
        { path: 'items.product', select: 'name slug images description' },
        { path: 'items.vendor', select: 'name businessName email phone' },
        { path: 'vendors.vendor', select: 'name businessName email phone' }
      ]);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found or access denied'
      });
    }

    res.json({
      success: true,
      order
    });

  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
});

// PUT /api/orders/:id/status - Update order status
router.put('/:id/status', protect, authorize('admin', 'vendor'), async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status, trackingNumber, vendorId } = req.body;
    const user = req.user;

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status'
      });
    }

    let query = { _id: orderId };

    // Vendor can only update their own orders
    if (user.role === 'vendor') {
      query['vendors.vendor'] = user.id;
    }

    const order = await Order.findOne(query);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found or access denied'
      });
    }

    // Update main order status or vendor-specific status
    if (vendorId && user.role === 'vendor') {
      // Update vendor-specific status
      const vendorOrder = order.vendors.find(v => v.vendor.toString() === vendorId);
      if (vendorOrder) {
        vendorOrder.status = status;
        if (trackingNumber) vendorOrder.trackingNumber = trackingNumber;
        if (status === 'shipped') vendorOrder.shippedAt = new Date();
        if (status === 'delivered') vendorOrder.deliveredAt = new Date();
      }
    } else {
      // Update main order status (admin only)
      order.status = status;
      if (trackingNumber) order.trackingNumber = trackingNumber;
      if (status === 'delivered') order.deliveredAt = new Date();
    }

    await order.save();

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order
    });

  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
});

// PUT /api/orders/:id/cancel - Cancel order (customer only)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const orderId = req.params.id;
    const user = req.user;

    const order = await Order.findOne({
      _id: orderId,
      customer: user.id,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found or cannot be cancelled'
      });
    }

    order.status = 'cancelled';
    await order.save();

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: item.quantity } }
      );
    }

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });

  } catch (error) {
    console.error('Error cancelling order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order',
      error: error.message
    });
  }
});

module.exports = router;