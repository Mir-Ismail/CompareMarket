import React from 'react';
import { Link } from 'react-router-dom';
import { useComparison } from '../context/ComparisonContext';
import { useCart } from '../context/CartContext';

const CompareProducts = () => {
  const { products, clearComparison, removeFromComparison, getCurrentCategory } = useComparison();
  const { addToCart, isInCart } = useCart();
  
  const category = getCurrentCategory();

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="gradient-primary bg-pattern py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg text-center mb-4 animate-fade-in-up">
              Product Comparison
            </h1>
            <p className="text-white/95 text-lg text-center font-medium drop-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Compare products side-by-side to make informed decisions
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="glass rounded-2xl p-8 shadow-lg animate-fade-in-up">
              <svg className="w-24 h-24 text-gray-400 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">No Products to Compare</h1>
              <p className="text-gray-600 mb-8">Add products to your comparison from the products page to see them side-by-side.</p>
              <Link 
                to="/products" 
                className="btn-primary inline-block"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Group comparison attributes
  const getComparisonData = () => {
    const attributes = {
      basic: ['name', 'price', 'description'],
      specifications: [],
      features: []
    };

    // Collect all unique specifications
    products.forEach(product => {
      product.specifications?.forEach(spec => {
        if (!attributes.specifications.find(s => s.name === spec.name)) {
          attributes.specifications.push({ name: spec.name });
        }
      });
    });

    // Collect all unique features
    products.forEach(product => {
      product.features?.forEach(feature => {
        if (!attributes.features.includes(feature)) {
          attributes.features.push(feature);
        }
      });
    });

    return attributes;
  };

  const comparisonData = getComparisonData();

  const getSpecValue = (product, specName) => {
    const spec = product.specifications?.find(s => s.name === specName);
    return spec ? spec.value : 'N/A';
  };

  const hasFeature = (product, feature) => {
    return product.features?.includes(feature);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-4 animate-fade-in-up">
              Product Comparison
            </h1>
            <p className="text-white/95 text-lg font-medium drop-shadow animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Comparing {products.length} products in {category?.name}
            </p>
          </div>
          
          <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={clearComparison}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold smooth-transition mr-4"
            >
              Clear All
            </button>
            <Link
              to="/products"
              className="bg-white text-gray-800 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold smooth-transition shadow-brand"
            >
              Add More Products
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Comparison Table */}
        <div className="glass rounded-2xl p-6 shadow-lg overflow-x-auto animate-fade-in-up">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 font-bold text-gray-800 w-1/5">Attribute</th>
                {products.map((product, index) => (
                  <th key={product._id} className="text-center p-4 w-1/5">
                    <div className="space-y-3">
                      <div className="relative">
                        <img
                          src={product.images?.[0]?.url || '/placeholder-product.jpg'}
                          alt={product.name}
                          className="w-24 h-24 object-cover rounded-xl mx-auto border-2 border-gray-200"
                        />
                        <button
                          onClick={() => removeFromComparison(product._id)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-600 smooth-transition"
                          title="Remove from comparison"
                        >
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                      <h3 className="font-bold text-gray-800 text-sm leading-tight">
                        {product.name}
                      </h3>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            
            <tbody>
              {/* Price Row */}
              <tr className="border-t border-gray-200">
                <td className="p-4 font-semibold text-gray-700 bg-gray-50">Price</td>
                {products.map(product => (
                  <td key={product._id} className="p-4 text-center">
                    <div className="text-2xl font-bold text-teal-600">
                      ${product.price.toFixed(2)}
                    </div>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <div className="text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </div>
                    )}
                  </td>
                ))}
              </tr>
              
              {/* Stock Row */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="p-4 font-semibold text-gray-700">Stock</td>
                {products.map(product => (
                  <td key={product._id} className="p-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.stock > 10 
                        ? 'bg-green-100 text-green-800' 
                        : product.stock > 0 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `${product.stock} left` : 'Out of Stock'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Vendor Row */}
              <tr className="border-t border-gray-200">
                <td className="p-4 font-semibold text-gray-700 bg-gray-50">Vendor</td>
                {products.map(product => (
                  <td key={product._id} className="p-4 text-center">
                    <span className="font-medium text-gray-800">
                      {product.vendor?.businessName || product.vendor?.name}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Description Row */}
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="p-4 font-semibold text-gray-700">Description</td>
                {products.map(product => (
                  <td key={product._id} className="p-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {product.shortDescription || product.description || 'No description available'}
                    </p>
                  </td>
                ))}
              </tr>

              {/* Specifications */}
              {comparisonData.specifications.length > 0 && (
                <>
                  <tr className="border-t-4 border-teal-200">
                    <td colSpan={products.length + 1} className="p-4 bg-teal-50">
                      <h3 className="font-bold text-teal-800 text-lg">Specifications</h3>
                    </td>
                  </tr>
                  {comparisonData.specifications.map((spec, index) => (
                    <tr key={spec.name} className={`border-t border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : ''}`}>
                      <td className="p-4 font-semibold text-gray-700">{spec.name}</td>
                      {products.map(product => (
                        <td key={product._id} className="p-4 text-center">
                          <span className="text-gray-800">{getSpecValue(product, spec.name)}</span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              )}

              {/* Features */}
              {comparisonData.features.length > 0 && (
                <>
                  <tr className="border-t-4 border-blue-200">
                    <td colSpan={products.length + 1} className="p-4 bg-blue-50">
                      <h3 className="font-bold text-blue-800 text-lg">Features</h3>
                    </td>
                  </tr>
                  {comparisonData.features.map((feature, index) => (
                    <tr key={feature} className={`border-t border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : ''}`}>
                      <td className="p-4 font-semibold text-gray-700">{feature}</td>
                      {products.map(product => (
                        <td key={product._id} className="p-4 text-center">
                          {hasFeature(product, feature) ? (
                            <svg className="w-6 h-6 text-green-500 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-6 h-6 text-red-500 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              )}

              {/* Action Buttons Row */}
              <tr className="border-t-4 border-gray-300 bg-white">
                <td className="p-4 font-bold text-gray-800">Actions</td>
                {products.map(product => (
                  <td key={product._id} className="p-4 text-center">
                    <div className="space-y-2">
                      <Link
                        to={`/products/${product._id}`}
                        className="block w-full btn-secondary text-sm py-2"
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0 || isInCart(product._id)}
                        className={`w-full py-2 px-3 rounded-xl font-semibold text-sm smooth-transition ${
                          product.stock === 0 
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : isInCart(product._id)
                            ? 'bg-green-100 text-green-800 border-2 border-green-300'
                            : 'btn-primary'
                        }`}
                      >
                        {product.stock === 0 
                          ? 'Out of Stock'
                          : isInCart(product._id)
                          ? '✓ In Cart'
                          : 'Add to Cart'
                        }
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompareProducts;