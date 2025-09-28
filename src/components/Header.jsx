import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CartIcon from './CartIcon';
import ComparisonIcon from './ComparisonIcon';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900 text-white shadow-2xl backdrop-blur-sm border-b border-white/10 relative overflow-hidden transition-all duration-300 ${
      isScrolled ? 'py-2' : 'py-0'
    }`}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>
      <div className={`absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl transition-opacity duration-300 ${
        isScrolled ? 'opacity-30' : 'opacity-100'
      }`}></div>
      <div className={`absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tl from-indigo-400/10 to-cyan-400/10 rounded-full blur-3xl transition-opacity duration-300 ${
        isScrolled ? 'opacity-30' : 'opacity-100'
      }`}></div>
      
      <div className={`container mx-auto px-4 relative z-10 transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}>
        <div className="flex justify-between items-center">
          <Link to="/" className={`font-bold bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent transition-all duration-300 ${
            isScrolled ? 'text-xl' : 'text-3xl'
          }`}>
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
        
        {/* Compact Search Bar (visible when scrolled) */}
        {isScrolled && (
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <div className="relative w-full group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-xl blur-sm group-focus-within:blur-md transition-all duration-300"></div>
              <div className="relative bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/20 overflow-hidden">
                <div className="flex items-center">
                  <div className="flex items-center pl-3 pr-2">
                    <svg className="w-4 h-4 text-gray-500 group-focus-within:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="flex-1 px-2 py-2 text-gray-800 bg-transparent focus:outline-none placeholder-gray-500 font-medium text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const searchTerm = e.target.value.trim();
                        if (searchTerm) {
                          window.location.href = `/products?search=${encodeURIComponent(searchTerm)}`;
                        }
                      }
                    }}
                  />
                  <button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 font-semibold transition-all duration-200 flex items-center space-x-1 shadow-lg text-sm"
                    onClick={() => {
                      const searchInput = document.querySelectorAll('input[placeholder*="Search"]')[isScrolled ? 1 : 0];
                      const searchTerm = searchInput?.value.trim();
                      if (searchTerm) {
                        window.location.href = `/products?search=${encodeURIComponent(searchTerm)}`;
                      }
                    }}
                  >
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Search Bar (full version - hidden when scrolled) */}
        <div className={`transition-all duration-500 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-96 opacity-100 mt-6'
        }`}>
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-2xl blur-xl group-focus-within:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                <div className="flex items-center">
                  <div className="flex items-center pl-6 pr-4">
                    <svg className="w-6 h-6 text-gray-500 group-focus-within:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search for products, brands, categories..."
                    className="flex-1 px-2 py-4 text-gray-800 bg-transparent focus:outline-none placeholder-gray-500 font-medium text-lg"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const searchTerm = e.target.value.trim();
                        if (searchTerm) {
                          window.location.href = `/products?search=${encodeURIComponent(searchTerm)}`;
                        }
                      }
                    }}
                  />
                  <button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
                    onClick={() => {
                      const searchInput = document.querySelector('input[placeholder*="Search for products"]');
                      const searchTerm = searchInput?.value.trim();
                      if (searchTerm) {
                        window.location.href = `/products?search=${encodeURIComponent(searchTerm)}`;
                      }
                    }}
                  >
                    <span>Search</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Quick Search Suggestions */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books'].map((suggestion, index) => (
                <button
                  key={index}
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm hover:bg-white/30 transition-all duration-200 border border-white/30"
                  onClick={() => {
                    window.location.href = `/products?search=${encodeURIComponent(suggestion)}`;
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;