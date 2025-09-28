import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CartIcon from './CartIcon';
import ComparisonIcon from './ComparisonIcon';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    {
      name: 'Electronics',
      subcategories: ['Smartphones', 'Laptops', 'Headphones', 'Cameras', 'Gaming']
    },
    {
      name: 'Fashion',
      subcategories: ['Men\'s Clothing', 'Women\'s Clothing', 'Shoes', 'Accessories', 'Jewelry']
    },
    {
      name: 'Home & Garden',
      subcategories: ['Furniture', 'Kitchen', 'Décor', 'Garden Tools', 'Storage']
    },
    {
      name: 'Sports & Outdoors',
      subcategories: ['Fitness', 'Outdoor Recreation', 'Team Sports', 'Water Sports', 'Winter Sports']
    },
    {
      name: 'Books & Media',
      subcategories: ['Books', 'Movies', 'Music', 'Games', 'Software']
    }
  ];

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent">
            MarketMatch
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-yellow-300 transition-colors">Home</Link>
            <Link to="/products" className="hover:text-yellow-300 transition-colors">Products</Link>
            
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="hover:text-yellow-300 transition-colors flex items-center"
              >
                Categories
                <svg className={`ml-1 w-4 h-4 transform transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-96 bg-white text-gray-800 rounded-lg shadow-xl z-50">
                  <div className="grid grid-cols-1 gap-4 p-6">
                    {categories.map((category, index) => (
                      <div key={index} className="border-b border-gray-200 pb-3 last:border-b-0">
                        <h3 className="font-semibold text-lg text-blue-600 mb-2">{category.name}</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {category.subcategories.map((sub, subIndex) => (
                            <Link
                              key={subIndex}
                              to={`/category/${category.name.toLowerCase()}/${sub.toLowerCase().replace(/['\s]/g, '-')}`}
                              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                              onClick={() => setIsDropdownOpen(false)}
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <Link to="/compare" className="hover:text-yellow-300 transition-colors">Compare Products</Link>
            <Link to="/about" className="hover:text-yellow-300 transition-colors">About</Link>
          </div>
          
          {/* Desktop Navigation - Auth dependent */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Cart and Comparison Icons - available to all users */}
            <ComparisonIcon />
            <CartIcon />
            
            {isAuthenticated ? (
              <>
                {/* Dashboard Link based on role */}
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin/dashboard" 
                    className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {user?.role === 'vendor' && (
                  <Link 
                    to="/vendor/dashboard" 
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Vendor Dashboard
                  </Link>
                )}
                
                {/* User Info and Logout */}
                <div className="flex items-center space-x-3">
                  <span className="text-white font-medium">
                    {user?.name} 
                    <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full ml-2">
                      {user?.role}
                    </span>
                  </span>
                  <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="bg-white text-blue-600 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex items-center px-3 py-2 border rounded text-white border-white hover:text-yellow-300 hover:border-yellow-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-blue-500">
            <div className="flex flex-col space-y-4 mt-4">
              <Link to="/" className="hover:text-yellow-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              
              <Link to="/products" className="hover:text-yellow-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Products
              </Link>
              
              {/* Mobile Categories */}
              <div>
                <button
                  onClick={toggleDropdown}
                  className="hover:text-yellow-300 transition-colors flex items-center justify-between w-full text-left"
                >
                  Categories
                  <svg className={`w-4 h-4 transform transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isDropdownOpen && (
                  <div className="mt-2 ml-4 space-y-3">
                    {categories.map((category, index) => (
                      <div key={index} className="border-l-2 border-yellow-300 pl-3">
                        <h4 className="font-semibold text-yellow-300 mb-2">{category.name}</h4>
                        <div className="space-y-1">
                          {category.subcategories.map((sub, subIndex) => (
                            <Link
                              key={subIndex}
                              to={`/category/${category.name.toLowerCase()}/${sub.toLowerCase().replace(/['\s]/g, '-')}`}
                              className="block text-sm text-gray-200 hover:text-yellow-300 transition-colors"
                              onClick={() => {
                                setIsDropdownOpen(false);
                                setIsMobileMenuOpen(false);
                              }}
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <Link to="/compare" className="hover:text-yellow-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Compare Products
              </Link>
              <Link to="/about" className="hover:text-yellow-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </Link>
              
              {/* Mobile Cart */}
              <div className="pt-2">
                <Link to="/cart" className="flex items-center hover:text-yellow-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.8 9.8M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6m-8 0V9a2 2 0 012-2h4a2 2 0 012 2v4.01" />
                  </svg>
                  Shopping Cart
                </Link>
              </div>
              
              {/* Mobile Auth/User Section */}
              <div className="flex flex-col space-y-2 pt-4 border-t border-blue-500">
                {isAuthenticated ? (
                  <>
                    {/* Dashboard Links for mobile */}
                    {user?.role === 'admin' && (
                      <Link 
                        to="/admin/dashboard" 
                        className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors text-center"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    {user?.role === 'vendor' && (
                      <Link 
                        to="/vendor/dashboard" 
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors text-center"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Vendor Dashboard
                      </Link>
                    )}
                    
                    <div className="text-center py-2">
                      <span className="text-white font-medium">
                        {user?.name}
                      </span>
                      <span className="block text-xs text-yellow-300">
                        {user?.role}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      to="/login" 
                      className="bg-white text-blue-600 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition-colors text-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link 
                      to="/register" 
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-colors text-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        
        {/* Search Bar */}
        <div className="mt-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands, categories..."
                className="w-full px-4 py-3 pl-12 pr-4 text-gray-800 bg-white rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <svg className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;