const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');

// GET /api/reviews/product/:productId - Get reviews for a product
router.get('/product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10, sort = 'newest', rating } = req.query;

    // Build query
    let query = { product: productId };
    if (rating && rating !== 'all') {
      query.rating = parseInt(rating);
    }

    // Build sort
    let sortOption = {};
    switch (sort) {
      case 'oldest':
        sortOption = { createdAt: 1 };
        break;
      case 'highest':
        sortOption = { rating: -1, createdAt: -1 };
        break;
      case 'lowest':
        sortOption = { rating: 1, createdAt: -1 };
        break;
      case 'helpful':
        sortOption = { isHelpful: -1, createdAt: -1 };
        break;
      default: // newest
        sortOption = { createdAt: -1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review.find(query)
      .populate('customer', 'name')
      .populate('vendorResponse.respondedBy', 'name businessName')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    const totalReviews = await Review.countDocuments(query);
    const totalPages = Math.ceil(totalReviews / parseInt(limit));

    // Get rating statistics
    const ratingStats = await Review.getProductRatingStats(productId);

    res.json({
      success: true,
      reviews,
      ratingStats,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalReviews,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews',
      error: error.message
    });
  }
});

// POST /api/reviews - Create a new review
router.post('/', protect, async (req, res) => {
  try {
    const { productId, rating, title, comment, images } = req.body;
    const customerId = req.user.id;

    // Validate required fields
    if (!productId || !rating || !title || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Product ID, rating, title, and comment are required'
      });
    }

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if user can review this product
    const reviewCheck = await Review.canUserReview(customerId, productId);
    if (!reviewCheck.canReview) {
      return res.status(403).json({
        success: false,
        message: reviewCheck.reason
      });
    }

    // Create review
    const review = new Review({
      product: productId,
      customer: customerId,
      order: reviewCheck.orderId,
      rating: parseInt(rating),
      title: title.trim(),
      comment: comment.trim(),
      images: images || []
    });

    await review.save();

    // Populate review data for response
    await review.populate([
      { path: 'customer', select: 'name' },
      { path: 'product', select: 'name' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      review
    });

  } catch (error) {
    console.error('Error creating review:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create review',
      error: error.message
    });
  }
});

// PUT /api/reviews/:id - Update a review (customer only)
router.put('/:id', protect, async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, title, comment, images } = req.body;
    const customerId = req.user.id;

    const review = await Review.findOne({
      _id: id,
      customer: customerId
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found or access denied'
      });
    }

    // Update fields
    if (rating !== undefined) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: 'Rating must be between 1 and 5'
        });
      }
      review.rating = parseInt(rating);
    }

    if (title !== undefined) review.title = title.trim();
    if (comment !== undefined) review.comment = comment.trim();
    if (images !== undefined) review.images = images;

    await review.save();

    await review.populate([
      { path: 'customer', select: 'name' },
      { path: 'product', select: 'name' }
    ]);

    res.json({
      success: true,
      message: 'Review updated successfully',
      review
    });

  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update review',
      error: error.message
    });
  }
});

// DELETE /api/reviews/:id - Delete a review
router.delete('/:id', protect, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = { _id: id };

    // Only customer can delete their own review, or admin can delete any review
    if (userRole !== 'admin') {
      query.customer = userId;
    }

    const review = await Review.findOneAndDelete(query);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found or access denied'
      });
    }

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete review',
      error: error.message
    });
  }
});

// PUT /api/reviews/:id/helpful - Mark review as helpful
router.put('/:id/helpful', protect, async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findByIdAndUpdate(
      id,
      { $inc: { isHelpful: 1 } },
      { new: true }
    ).populate('customer', 'name');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.json({
      success: true,
      message: 'Review marked as helpful',
      review
    });

  } catch (error) {
    console.error('Error marking review as helpful:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark review as helpful',
      error: error.message
    });
  }
});

// PUT /api/reviews/:id/respond - Vendor response to review
router.put('/:id/respond', protect, authorize('vendor', 'admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;
    const vendorId = req.user.id;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Response message is required'
      });
    }

    const review = await Review.findById(id).populate('product', 'vendor');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Check if vendor owns the product (admin can respond to any)
    if (req.user.role === 'vendor' && review.product.vendor.toString() !== vendorId) {
      return res.status(403).json({
        success: false,
        message: 'You can only respond to reviews of your own products'
      });
    }

    review.vendorResponse = {
      message: message.trim(),
      respondedAt: new Date(),
      respondedBy: vendorId
    };

    await review.save();

    await review.populate([
      { path: 'customer', select: 'name' },
      { path: 'vendorResponse.respondedBy', select: 'name businessName' }
    ]);

    res.json({
      success: true,
      message: 'Response added successfully',
      review
    });

  } catch (error) {
    console.error('Error adding vendor response:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add response',
      error: error.message
    });
  }
});

// GET /api/reviews/user/my-reviews - Get current user's reviews
router.get('/user/my-reviews', protect, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review.find({ customer: req.user.id })
      .populate('product', 'name slug images')
      .populate('vendorResponse.respondedBy', 'name businessName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalReviews = await Review.countDocuments({ customer: req.user.id });
    const totalPages = Math.ceil(totalReviews / parseInt(limit));

    res.json({
      success: true,
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalReviews,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews',
      error: error.message
    });
  }
});

// GET /api/reviews/check/:productId - Check if user can review a product
router.get('/check/:productId', protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const customerId = req.user.id;

    const reviewCheck = await Review.canUserReview(customerId, productId);

    res.json({
      success: true,
      ...reviewCheck
    });

  } catch (error) {
    console.error('Error checking review eligibility:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check review eligibility',
      error: error.message
    });
  }
});

module.exports = router;