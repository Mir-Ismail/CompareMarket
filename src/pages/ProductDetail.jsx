import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ApiService from '../utils/api';
import ProductReviews from '../components/ProductReviews';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const { user } = useAuth();
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await ApiService.getProduct(id);
      
      if (response.success) {
        setProduct(response.product);
      } else {
        setError('Product not found');
      }
    } catch (err) {
      setError(err.message || 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setAddingToCart(true);
      setCartMessage('');
      
      const response = await ApiService.addToCart(product._id, quantity);
      
      if (response.success) {
        setCartMessage('✅ Added to cart successfully!');
        setTimeout(() => setCartMessage(''), 3000);
      }
    } catch (error) {
      setCartMessage(`❌ ${error.message}`);
      setTimeout(() => setCartMessage(''), 5000);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    await handleAddToCart();
    // You can navigate to cart or checkout page here
    // navigate('/cart');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center">
          <div className="loading-spinner w-8 h-8"></div>
          <span className="ml-3 text-gray-600 font-medium">Loading product...</span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="alert-error mb-4">
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error || 'Product not found'}
            </div>
          </div>
          <Link to="/products" className="btn-secondary inline-block">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const maxQuantity = Math.min(product.stock, 10); // Limit to 10 or available stock
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="gradient-primary bg-pattern py-6">
        <div className="container mx-auto px-4">
          <nav className="flex text-white/90 text-sm animate-fade-in-up">
            <Link to="/" className="hover:text-yellow-300 smooth-transition">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-yellow-300 smooth-transition">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-white font-semibold">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="animate-slide-in-right">
            <div className="glass rounded-2xl p-6 shadow-lg">
              {/* Main Image */}
              <div className="mb-4">
                <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                  <img
                    src={product.images?.[selectedImage]?.url || '/placeholder-product.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Image Thumbnails */}
              {product.images?.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 smooth-transition ${
                        selectedImage === index ? 'border-teal-400' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Information */}
          <div className="animate-fade-in-up">
            <div className="glass rounded-2xl p-6 shadow-lg">
              {/* Product Title */}
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {product.name}
              </h1>
              
              {/* Vendor */}
              <div className="flex items-center mb-4">
                <span className="text-gray-600 mr-2">Sold by:</span>
                <span className="font-semibold text-teal-600">
                  {product.vendor?.businessName || product.vendor?.name}
                </span>
              </div>
              
              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center">
                  <span className="text-4xl font-bold text-gray-800 mr-3">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <>
                      <span className="text-xl text-gray-500 line-through mr-2">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-bold">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>
              </div>
              
              {/* Stock Status */}
              <div className="mb-6">
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">Stock:</span>
                  <span className={`font-semibold ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
                  </span>
                </div>
              </div>
              
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || product.shortDescription}
                </p>
              </div>
              
              {/* Specifications */}
              {product.specifications?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Specifications</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="grid grid-cols-1 gap-2">
                      {product.specifications.map((spec, index) => (
                        <div key={index} className="flex justify-between py-1">
                          <span className="text-gray-600">{spec.name}:</span>
                          <span className="font-medium text-gray-800">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Features */}
              {product.features?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Key Features</h3>
                  <ul className="bg-gray-50 rounded-xl p-4">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center py-1">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Add to Cart Section */}
              {product.stock > 0 && (
                <div className="border-t pt-6">
                  <div className="flex items-center mb-4">
                    <label className="text-gray-600 mr-4">Quantity:</label>
                    <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 hover:bg-gray-100 smooth-transition"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 bg-gray-50 font-semibold">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                        className="px-3 py-2 hover:bg-gray-100 smooth-transition"
                      >
                        +
                      </button>
                    </div>
                    <span className="ml-4 text-sm text-gray-500">
                      (Max: {maxQuantity})
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      onClick={handleAddToCart}
                      disabled={isInCart(product._id)}
                      className={`py-3 px-4 rounded-xl font-semibold smooth-transition ${
                        isInCart(product._id)
                          ? 'bg-green-100 text-green-800 border-2 border-green-300'
                          : 'btn-secondary transform hover:scale-105 active:scale-95'
                      }`}
                    >
                      {isInCart(product._id) ? '✓ Added to Cart' : 'Add to Cart'}
                    </button>
                    
                    <button
                      onClick={handleAddToComparison}
                      disabled={isInComparison(product._id)}
                      className={`py-3 px-4 rounded-xl font-semibold smooth-transition ${
                        isInComparison(product._id)
                          ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                          : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 border-2 border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {isInComparison(product._id) ? '✓ In Comparison' : 'Compare'}
                    </button>
                    
                    <button
                      onClick={handleBuyNow}
                      className="btn-primary"
                    >
                      Buy Now
                    </button>
                  </div>
                  
                  {cartItem && (
                    <p className="text-sm text-green-600 mt-2 text-center">
                      {cartItem.quantity} item(s) in cart
                    </p>
                  )}
                </div>
              )}
              
              {product.stock === 0 && (
                <div className="border-t pt-6 text-center">
                  <button
                    disabled
                    className="w-full py-3 px-6 rounded-xl bg-gray-300 text-gray-500 font-semibold cursor-not-allowed"
                  >
                    Out of Stock
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Reviews Section */}
        <div className="mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
            <ProductReviews productId={product._id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;