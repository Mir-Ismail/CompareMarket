const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true // Only customers who bought the product can review
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, 'Review title cannot be more than 100 characters']
  },
  comment: {
    type: String,
    required: true,
    trim: true,
    maxlength: [1000, 'Review comment cannot be more than 1000 characters']
  },
  images: [{
    url: String,
    alt: String
  }],
  isVerified: {
    type: Boolean,
    default: false // Admin can verify reviews
  },
  isHelpful: {
    type: Number,
    default: 0 // Count of helpful votes
  },
  isReported: {
    type: Boolean,
    default: false
  },
  vendorResponse: {
    message: String,
    respondedAt: Date,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }
}, {
  timestamps: true
});

// Compound indexes for better query performance
reviewSchema.index({ product: 1, createdAt: -1 });
reviewSchema.index({ customer: 1, createdAt: -1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ product: 1, customer: 1 }, { unique: true }); // One review per customer per product

// Static method to calculate product rating statistics
reviewSchema.statics.getProductRatingStats = async function(productId) {
  const stats = await this.aggregate([
    { $match: { product: new mongoose.Types.ObjectId(productId) } },
    {
      $group: {
        _id: null,
        totalReviews: { $sum: 1 },
        averageRating: { $avg: '$rating' },
        ratingDistribution: {
          $push: '$rating'
        }
      }
    },
    {
      $addFields: {
        averageRating: { $round: ['$averageRating', 1] }
      }
    }
  ]);

  if (stats.length === 0) {
    return {
      totalReviews: 0,
      averageRating: 0,
      ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    };
  }

  const result = stats[0];
  
  // Calculate rating distribution
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  result.ratingDistribution.forEach(rating => {
    distribution[rating] = (distribution[rating] || 0) + 1;
  });

  return {
    totalReviews: result.totalReviews,
    averageRating: result.averageRating,
    ratingDistribution: distribution
  };
};

// Method to check if user can review this product
reviewSchema.statics.canUserReview = async function(userId, productId) {
  // Check if user has purchased this product
  const Order = mongoose.model('Order');
  const order = await Order.findOne({
    customer: userId,
    'items.product': productId,
    status: 'delivered'
  });

  if (!order) {
    return { canReview: false, reason: 'You can only review products you have purchased and received' };
  }

  // Check if user already reviewed this product
  const existingReview = await this.findOne({
    customer: userId,
    product: productId
  });

  if (existingReview) {
    return { canReview: false, reason: 'You have already reviewed this product' };
  }

  return { canReview: true, orderId: order._id };
};

// Virtual for helpful percentage
reviewSchema.virtual('helpfulPercentage').get(function() {
  return this.isHelpful > 0 ? Math.round((this.isHelpful / (this.isHelpful + 1)) * 100) : 0;
});

// Update product rating when review is saved or updated
reviewSchema.post('save', async function() {
  const Product = mongoose.model('Product');
  const stats = await this.constructor.getProductRatingStats(this.product);
  
  await Product.findByIdAndUpdate(this.product, {
    'ratings.average': stats.averageRating,
    'ratings.count': stats.totalReviews
  });
});

// Update product rating when review is deleted
reviewSchema.post('findOneAndDelete', async function(doc) {
  if (doc) {
    const Product = mongoose.model('Product');
    const stats = await doc.constructor.getProductRatingStats(doc.product);
    
    await Product.findByIdAndUpdate(doc.product, {
      'ratings.average': stats.averageRating,
      'ratings.count': stats.totalReviews
    });
  }
});

module.exports = mongoose.model('Review', reviewSchema);