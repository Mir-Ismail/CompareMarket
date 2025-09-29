const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

// GET /api/cart - Get user's cart
router.get('/', protect, async (req, res) => {
  try {
    const cart = await Cart.getOrCreateCart(req.user.id);
    
    // Filter out inactive products and update prices
    const activeItems = [];
    let hasUpdates = false;
    
    for (const item of cart.items) {
      if (item.product && item.product.isActive && item.product.stock > 0) {
        // Update price if it has changed
        if (item.price !== item.product.price) {
          item.price = item.product.price;
          hasUpdates = true;
        }
        activeItems.push(item);
      } else {
        hasUpdates = true; // Item will be removed
      }
    }
    
    if (hasUpdates) {
      cart.items = activeItems;
      await cart.save();
    }

    res.json({
      success: true,
      cart
    });

  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cart',
      error: error.message
    });
  }
});

// POST /api/cart/add - Add item to cart
router.post('/add', protect, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }

    // Check if product exists and is available
    const product = await Product.findById(productId).populate('vendor', 'name businessName');
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (!product.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Product is not available'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock. Available: ${product.stock}`
      });
    }

    // Get or create cart
    const cart = await Cart.getOrCreateCart(req.user.id);
    
    // Check current quantity in cart
    const existingItem = cart.items.find(item => item.product._id.toString() === productId);
    const currentQuantity = existingItem ? existingItem.quantity : 0;
    
    if (currentQuantity + quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Cannot add ${quantity} items. Current in cart: ${currentQuantity}, Available: ${product.stock}`
      });
    }

    // Add item to cart
    cart.addItem(productId, quantity, product.price);
    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name slug price images stock isActive vendor',
      populate: {
        path: 'vendor',
        select: 'name businessName'
      }
    });

    res.json({
      success: true,
      message: 'Item added to cart',
      cart: updatedCart
    });

  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add item to cart',
      error: error.message
    });
  }
});

// PUT /api/cart/update - Update item quantity in cart
router.put('/update', protect, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    if (quantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity cannot be negative'
      });
    }

    const cart = await Cart.getOrCreateCart(req.user.id);

    if (quantity > 0) {
      // Check product stock
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      if (quantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock. Available: ${product.stock}`
        });
      }
    }

    // Update quantity
    cart.updateItemQuantity(productId, quantity);
    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name slug price images stock isActive vendor',
      populate: {
        path: 'vendor',
        select: 'name businessName'
      }
    });

    res.json({
      success: true,
      message: quantity === 0 ? 'Item removed from cart' : 'Cart updated',
      cart: updatedCart
    });

  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update cart',
      error: error.message
    });
  }
});

// DELETE /api/cart/remove/:productId - Remove item from cart
router.delete('/remove/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.getOrCreateCart(req.user.id);
    cart.removeItem(productId);
    await cart.save();

    // Populate and return updated cart
    const updatedCart = await Cart.findById(cart._id).populate({
      path: 'items.product',
      select: 'name slug price images stock isActive vendor',
      populate: {
        path: 'vendor',
        select: 'name businessName'
      }
    });

    res.json({
      success: true,
      message: 'Item removed from cart',
      cart: updatedCart
    });

  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove item from cart',
      error: error.message
    });
  }
});

// DELETE /api/cart/clear - Clear entire cart
router.delete('/clear', protect, async (req, res) => {
  try {
    const cart = await Cart.getOrCreateCart(req.user.id);
    cart.clear();
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      cart
    });

  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to clear cart',
      error: error.message
    });
  }
});

// GET /api/cart/count - Get cart item count
router.get('/count', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    const count = cart ? cart.totalItems : 0;

    res.json({
      success: true,
      count
    });

  } catch (error) {
    console.error('Error fetching cart count:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cart count',
      error: error.message
    });
  }
});

module.exports = router;