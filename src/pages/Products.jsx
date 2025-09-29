import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useComparison } from '../context/ComparisonContext';
import ApiService from '../utils/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { addToCart, isInCart, getCartItem } = useCart();
  const { addToComparison, isInComparison, canAddToComparison, error: comparisonError, clearError } = useComparison();
  
  // Filter states
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'createdAt'
  });
  
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
    hasNext: false,
    hasPrev: false
  });

  // Fetch products based on current filters
  useEffect(() => {
    fetchProducts();
  }, [filters, pagination.page]);

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page: pagination.page,
        limit: 12,
        ...(filters.search && { search: filters.search }),
        ...(filters.category && { category: filters.category }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.sort && { sort: filters.sort })
      };
      
      const response = await ApiService.getProducts(params);
      
      if (response.success) {
        setProducts(response.products || []);
        setPagination(response.pagination || {});
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await ApiService.getCategories();
      if (response.success) {
        setCategories(response.categories || []);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
    
    // Update URL params
    const newParams = new URLSearchParams();
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k]) newParams.set(k, newFilters[k]);
    });
    setSearchParams(newParams);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleAddToComparison = (product) => {
    const { canAdd, reason } = canAddToComparison(product);
    if (canAdd) {
      addToComparison(product);
    } else {
      console.log('Cannot add to comparison:', reason);
    }
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      sort: 'createdAt'
    });
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg text-center mb-4 animate-fade-in-up">
            Discover Amazing Products
          </h1>
          <p className="text-white/95 text-lg text-center font-medium drop-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Browse thousands of products from verified vendors
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="glass rounded-2xl p-6 shadow-lg animate-slide-in-right">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-teal-600 hover:text-teal-800 font-medium smooth-transition"
                >
                  Clear All
                </button>
              </div>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="Search products..."
                  className="form-input"
                />
              </div>
              
              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="form-input"
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    placeholder="Min $"
                    className="form-input text-sm"
                  />
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    placeholder="Max $"
                    className="form-input text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <div className="animate-fade-in-up">
                <h2 className="text-2xl font-bold text-gray-800">
                  {pagination.total > 0 ? `${pagination.total} Products Found` : 'No Products Found'}
                </h2>
                {filters.search && (
                  <p className="text-gray-600 mt-1">Search results for "{filters.search}"</p>
                )}
              </div>
              
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="form-input w-auto animate-slide-in-right"
              >
                <option value="createdAt">Newest First</option>
                <option value="-createdAt">Oldest First</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="-name">Name Z-A</option>
              </select>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="loading-spinner w-8 h-8"></div>
                <span className="ml-3 text-gray-600 font-medium">Loading products...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="alert-error text-center">
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              </div>
            )}

            {/* Comparison Error */}
            {comparisonError && (
              <div className="alert-error text-center mb-4">
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {comparisonError}
                  <button 
                    onClick={clearError}
                    className="ml-3 text-red-800 hover:text-red-900 underline"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Products Grid */}
            {!loading && !error && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product, index) => (
                    <div 
                      key={product._id} 
                      className="glass rounded-2xl overflow-hidden shadow-brand hover:shadow-xl smooth-transition transform hover:scale-105 animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {/* Product Image */}
                      <div className="relative overflow-hidden h-48 bg-gray-100">
                        <img
                          src={product.images?.[0]?.url || '/placeholder-product.jpg'}
                          alt={product.name}
                          className="w-full h-full object-cover smooth-transition hover:scale-110"
                        />
                        {!product.isActive && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                            Inactive
                          </div>
                        )}
                        {product.stock === 0 && (
                          <div className="absolute top-2 right-2 bg-gray-800 text-white px-2 py-1 rounded-full text-xs font-bold">
                            Out of Stock
                          </div>
                        )}
                      </div>
                      
                      {/* Product Info */}
                      <div className="p-4">
                        <Link to={`/products/${product._id}`}>
                          <h3 className="font-bold text-gray-800 hover:text-brand.teal smooth-transition mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                        </Link>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {product.shortDescription || product.description}
                        </p>
                        
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-2xl font-bold text-brand.navy">
                              ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="ml-2 text-sm text-gray-500 line-through">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                          </div>
                          <span className="text-sm text-gray-500">
                            Stock: {product.stock}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600">
                            by {product.vendor?.businessName || product.vendor?.name}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stock === 0 || isInCart(product._id)}
                            className={`flex-1 px-3 py-2 rounded-xl font-semibold text-sm smooth-transition ${
                              product.stock === 0 
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : isInCart(product._id)
                                ? 'bg-green-100 text-green-800 border-2 border-green-300'
                                : 'btn-secondary transform hover:scale-105 active:scale-95'
                            }`}
                          >
                            {product.stock === 0 
                              ? 'Out of Stock'
                              : isInCart(product._id)
                              ? '✓ Added'
                              : 'Add to Cart'
                            }
                          </button>
                          
                          <button
                            onClick={() => handleAddToComparison(product)}
                            disabled={isInComparison(product._id)}
                            title={isInComparison(product._id) ? 'Already in comparison' : 'Add to comparison'}
                            className={`p-2 rounded-xl smooth-transition ${
                              isInComparison(product._id)
                                ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                                : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 border-2 border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="flex justify-center mt-8 animate-fade-in-up">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={!pagination.hasPrev}
                        className="px-4 py-2 rounded-xl bg-white text-gray-600 border-2 border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed smooth-transition hover:border-teal-300 hover:text-teal-600"
                      >
                        Previous
                      </button>
                      
                      <span className="px-4 py-2 rounded-xl bg-teal-100 text-teal-800 border-2 border-teal-300 font-semibold">
                        Page {pagination.page} of {pagination.pages}
                      </span>
                      
                      <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={!pagination.hasNext}
                        className="px-4 py-2 rounded-xl bg-white text-gray-600 border-2 border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed smooth-transition hover:border-teal-300 hover:text-teal-600"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;