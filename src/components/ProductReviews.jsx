import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ApiService from '../utils/api';

const StarRating = ({ rating, size = 'sm', showValue = false }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${sizeClasses[size]} ${
            star <= rating ? 'text-yellow-400' : 'text-gray-300'
          } fill-current`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {showValue && <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>}
    </div>
  );
};

const RatingDistribution = ({ ratingStats }) => {
  const { totalReviews, ratingDistribution } = ratingStats;
  
  if (totalReviews === 0) return null;

  return (
    <div className="space-y-2">
      {[5, 4, 3, 2, 1].map((rating) => {
        const count = ratingDistribution[rating] || 0;
        const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
        
        return (
          <div key={rating} className="flex items-center text-sm">
            <span className="w-8">{rating}★</span>
            <div className="flex-1 mx-3 bg-gray-200 rounded-full h-2">
              <div
                className="bg-yellow-400 h-2 rounded-full"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <span className="w-12 text-gray-600">{count}</span>
          </div>
        );
      })}
    </div>
  );
};

const ReviewForm = ({ productId, onReviewSubmitted, onCancel }) => {
  const [formData, setFormData] = useState({
    rating: 5,
    title: '',
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.comment.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await ApiService.createReview({
        productId,
        rating: formData.rating,
        title: formData.title.trim(),
        comment: formData.comment.trim()
      });

      if (response.success) {
        onReviewSubmitted(response.review);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg border">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Write a Review</h3>
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rating *
          </label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                className="focus:outline-none"
              >
                <svg
                  className={`w-8 h-8 ${
                    star <= formData.rating ? 'text-yellow-400' : 'text-gray-300'
                  } fill-current hover:text-yellow-400 transition-colors`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Review Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Sum up your review in a few words"
            maxLength={100}
            required
          />
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Review *
          </label>
          <textarea
            value={formData.comment}
            onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Share your experience with this product..."
            maxLength={1000}
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.comment.length}/1000 characters
          </p>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const ReviewCard = ({ review, onMarkHelpful, onVendorRespond, currentUser }) => {
  const [showResponseForm, setShowResponseForm] = useState(false);
  const [vendorResponse, setVendorResponse] = useState('');
  const [submittingResponse, setSubmittingResponse] = useState(false);

  const handleVendorResponse = async () => {
    if (!vendorResponse.trim()) return;

    try {
      setSubmittingResponse(true);
      await onVendorRespond(review._id, vendorResponse.trim());
      setVendorResponse('');
      setShowResponseForm(false);
    } catch (error) {
      console.error('Error submitting response:', error);
    } finally {
      setSubmittingResponse(false);
    }
  };

  const canRespond = currentUser && 
    (currentUser.role === 'admin' || 
     (currentUser.role === 'vendor' && !review.vendorResponse));

  return (
    <div className="border border-gray-200 rounded-lg p-6">
      {/* Review Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <StarRating rating={review.rating} size="sm" />
            <span className="text-sm text-gray-600">
              by {review.customer.name}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>
          <h4 className="font-medium text-gray-900">{review.title}</h4>
        </div>
        {review.isVerified && (
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            ✓ Verified Purchase
          </span>
        )}
      </div>

      {/* Review Content */}
      <p className="text-gray-700 mb-4">{review.comment}</p>

      {/* Review Actions */}
      <div className="flex items-center space-x-4 text-sm">
        <button
          onClick={() => onMarkHelpful(review._id)}
          className="text-gray-600 hover:text-blue-600 transition-colors"
        >
          👍 Helpful ({review.isHelpful})
        </button>
        {canRespond && (
          <button
            onClick={() => setShowResponseForm(!showResponseForm)}
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            💬 Respond
          </button>
        )}
      </div>

      {/* Vendor Response Form */}
      {showResponseForm && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <textarea
            value={vendorResponse}
            onChange={(e) => setVendorResponse(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Respond to this review..."
            maxLength={500}
          />
          <div className="flex space-x-2 mt-2">
            <button
              onClick={handleVendorResponse}
              disabled={submittingResponse || !vendorResponse.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {submittingResponse ? 'Submitting...' : 'Submit Response'}
            </button>
            <button
              onClick={() => setShowResponseForm(false)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Existing Vendor Response */}
      {review.vendorResponse && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-blue-800 font-medium text-sm">
              Response from {review.vendorResponse.respondedBy?.businessName || review.vendorResponse.respondedBy?.name}
            </span>
            <span className="text-blue-600 text-xs">
              {new Date(review.vendorResponse.respondedAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-blue-800 text-sm">{review.vendorResponse.message}</p>
        </div>
      )}
    </div>
  );
};

const ProductReviews = ({ productId }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [ratingStats, setRatingStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [filterByRating, setFilterByRating] = useState('all');

  useEffect(() => {
    if (productId) {
      fetchReviews();
      if (user) {
        checkReviewEligibility();
      }
    }
  }, [productId, user, currentPage, sortBy, filterByRating]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await ApiService.getProductReviews(productId, {
        page: currentPage,
        limit: 10,
        sort: sortBy,
        rating: filterByRating
      });

      if (response.success) {
        setReviews(response.reviews);
        setRatingStats(response.ratingStats);
        setTotalPages(response.pagination.totalPages);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const checkReviewEligibility = async () => {
    try {
      const response = await ApiService.checkReviewEligibility(productId);
      setCanReview(response.canReview);
    } catch (error) {
      console.error('Error checking review eligibility:', error);
    }
  };

  const handleReviewSubmitted = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
    setShowReviewForm(false);
    setCanReview(false);
    // Refresh to get updated stats
    fetchReviews();
  };

  const handleMarkHelpful = async (reviewId) => {
    try {
      await ApiService.markReviewHelpful(reviewId);
      // Update the review in state
      setReviews(prev => prev.map(review => 
        review._id === reviewId 
          ? { ...review, isHelpful: review.isHelpful + 1 }
          : review
      ));
    } catch (error) {
      console.error('Error marking review as helpful:', error);
    }
  };

  const handleVendorRespond = async (reviewId, response) => {
    try {
      const result = await ApiService.respondToReview(reviewId, response);
      if (result.success) {
        // Update the review with vendor response
        setReviews(prev => prev.map(review => 
          review._id === reviewId ? result.review : review
        ));
      }
    } catch (error) {
      console.error('Error submitting vendor response:', error);
      throw error;
    }
  };

  if (loading && reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-600 mt-2">Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      {ratingStats && ratingStats.totalReviews > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {ratingStats.averageRating.toFixed(1)}
              </div>
              <StarRating rating={ratingStats.averageRating} size="lg" />
              <p className="text-gray-600 mt-2">
                Based on {ratingStats.totalReviews} review{ratingStats.totalReviews !== 1 ? 's' : ''}
              </p>
            </div>
            <div>
              <RatingDistribution ratingStats={ratingStats} />
            </div>
          </div>
        </div>
      )}

      {/* Write Review Button */}
      {user && canReview && !showReviewForm && (
        <button
          onClick={() => setShowReviewForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Write a Review
        </button>
      )}

      {/* Review Form */}
      {showReviewForm && (
        <ReviewForm
          productId={productId}
          onReviewSubmitted={handleReviewSubmitted}
          onCancel={() => setShowReviewForm(false)}
        />
      )}

      {/* Filters and Sorting */}
      {reviews.length > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Filter:</label>
            <select
              value={filterByRating}
              onChange={(e) => setFilterByRating(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>
      )}

      {/* Reviews List */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {reviews.length === 0 && !loading && !error && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
          <p className="text-gray-600">
            {user ? 'Be the first to review this product!' : 'Sign in to write a review'}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {reviews.map((review) => (
          <ReviewCard
            key={review._id}
            review={review}
            onMarkHelpful={handleMarkHelpful}
            onVendorRespond={handleVendorRespond}
            currentUser={user}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;