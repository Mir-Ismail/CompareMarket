import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useComparison } from '../context/ComparisonContext';

const ComparisonIcon = () => {
  const { products, getComparisonCount, removeFromComparison, getCurrentCategory } = useComparison();
  const [isOpen, setIsOpen] = useState(false);
  
  const count = getComparisonCount();
  const category = getCurrentCategory();

  return (
    <div className="relative">
      {/* Comparison Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white hover:text-yellow-300 smooth-transition"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        
        {/* Items Count Badge */}
        {count > 0 && (
          <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-glow">
            {count}
          </span>
        )}
      </button>

      {/* Comparison Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Dropdown Content */}
          <div className="absolute right-0 top-full mt-2 w-80 glass rounded-2xl shadow-xl z-50 animate-slide-in-right">
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Product Comparison ({count}/4)
              </h3>
              
              {category && (
                <p className="text-sm text-gray-600 mb-3">
                  Category: <span className="font-semibold">{category.name}</span>
                </p>
              )}
              
              {products.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-gray-600">No products to compare</p>
                  <Link 
                    to="/products" 
                    className="inline-block mt-3 btn-secondary text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <>
                  {/* Comparison Items */}
                  <div className="space-y-3 mb-4">
                    {products.map((product) => (
                      <div key={product._id} className="flex items-center p-3 bg-white rounded-xl">
                        <img 
                          src={product.images?.[0]?.url || '/placeholder-product.jpg'} 
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded-lg mr-3"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-gray-800 truncate">
                            {product.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                        
                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromComparison(product._id)}
                          className="ml-2 text-red-500 hover:text-red-700 smooth-transition"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  {/* Actions */}
                  <div className="space-y-2">
                    <Link 
                      to="/compare"
                      className="w-full btn-primary text-center text-sm block"
                      onClick={() => setIsOpen(false)}
                    >
                      Compare Products
                    </Link>
                    <button 
                      onClick={() => {
                        clearComparison();
                        setIsOpen(false);
                      }}
                      className="w-full text-center text-sm text-red-600 hover:text-red-800 py-2 smooth-transition"
                    >
                      Clear All
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ComparisonIcon;