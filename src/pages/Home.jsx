import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Hero slider images
  const heroSlides = [
    {
      image: '/attached_assets/stock_images/modern_e-commerce_he_228bcd28.jpg',
      title: 'Welcome to MarketMatch',
      subtitle: 'Your premium marketplace where buyers discover amazing products',
      cta: 'Start Shopping Now',
      link: '/products'
    },
    {
      image: '/attached_assets/stock_images/modern_e-commerce_he_aeb7e3a1.jpg',
      title: 'Discover Quality Products',
      subtitle: 'From trusted vendors worldwide with guaranteed quality',
      cta: 'Explore Products',
      link: '/products'
    },
    {
      image: '/attached_assets/stock_images/modern_e-commerce_he_327d2738.jpg',
      title: 'Compare & Choose Best',
      subtitle: 'Use our unique comparison tool to make informed decisions',
      cta: 'Compare Products',
      link: '/compare'
    }
  ];

  // Featured products data
  const featuredProducts = [
    {
      image: '/attached_assets/stock_images/featured_products_el_1b370621.jpg',
      title: 'Latest Electronics',
      description: 'Cutting-edge technology products',
      price: '$299.99',
      originalPrice: '$399.99'
    },
    {
      image: '/attached_assets/stock_images/featured_products_el_d7064032.jpg',
      title: 'Smart Devices',
      description: 'Innovative smart home solutions',
      price: '$199.99',
      originalPrice: null
    },
    {
      image: '/attached_assets/stock_images/featured_products_el_ab74082f.jpg',
      title: 'Premium Gadgets',
      description: 'High-quality tech accessories',
      price: '$149.99',
      originalPrice: '$189.99'
    },
    {
      image: '/attached_assets/stock_images/featured_products_el_c19a4931.jpg',
      title: 'Digital Solutions',
      description: 'Modern digital lifestyle products',
      price: '$89.99',
      originalPrice: null
    }
  ];

  // Category showcase
  const categories = [
    {
      image: '/attached_assets/stock_images/featured_products_el_1b370621.jpg',
      title: 'Electronics',
      description: 'Latest gadgets & technology',
      itemCount: '500+ Products'
    },
    {
      image: '/attached_assets/stock_images/fashion_clothing_acc_65383660.jpg',
      title: 'Fashion',
      description: 'Trendy clothing & accessories',
      itemCount: '300+ Products'
    },
    {
      image: '/attached_assets/stock_images/home_lifestyle_produ_f3395fda.jpg',
      title: 'Home & Lifestyle',
      description: 'Beautiful home decor items',
      itemCount: '250+ Products'
    }
  ];

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slider Section */}
      <div className="relative h-[70vh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center max-w-4xl mx-auto px-4">
                  <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-6 animate-fade-in-up">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/95 mb-8 font-medium drop-shadow animate-fade-in-up">
                    {slide.subtitle}
                  </p>
                  <Link 
                    to={slide.link} 
                    className="btn-accent text-lg px-8 py-4 transform hover:scale-105 active:scale-95 animate-fade-in-up"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        {/* Slider Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="py-20 relative overflow-hidden bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-300/20 to-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-teal-300/20 to-green-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 left-1/4 w-60 h-60 bg-gradient-to-r from-yellow-200/10 to-orange-200/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-6 animate-fade-in-up">
              Featured Products
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed animate-fade-in-up bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              Discover our handpicked selection of premium products from trusted vendors
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={index}
                className="group bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-white/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden h-48 sm:h-56">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      Featured
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      to="/products"
                      className="w-full bg-white/90 hover:bg-white text-gray-800 font-semibold py-2 px-4 rounded-xl text-center block backdrop-blur-sm shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Quick View
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <Link
                      to="/products"
                      className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold px-4 py-2 rounded-xl text-sm transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Showcase */}
      <div className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-100 via-white to-blue-50">
        {/* Geometric Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(139,69,19)" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-700 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 animate-fade-in-up">
              Shop by Category
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 font-medium leading-relaxed animate-fade-in-up bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                Explore our diverse range of product categories to find exactly what you need
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to="/products"
                className="relative group bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 border border-white/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{category.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full font-semibold">
                          {category.itemCount}
                        </span>
                        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-2 rounded-full transform group-hover:rotate-45 transition-transform duration-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center relative"
          style={{ backgroundImage: `url(/attached_assets/stock_images/fashion_clothing_acc_1239c6e5.jpg)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-purple-900/50 to-black/70"></div>
          
          {/* Animated overlay effects */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-bl from-pink-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl mx-auto px-4">
              <div className="bg-black/30 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent">
                  Special Offers Available
                </h2>
                <p className="text-xl md:text-2xl mb-8 animate-fade-in-up text-gray-100 font-medium">
                  Get up to <span className="text-yellow-300 font-bold text-3xl">50% OFF</span> on selected items. Limited time offer!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link 
                    to="/products"
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold text-lg px-8 py-4 rounded-2xl transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl animate-fade-in-up"
                  >
                    Shop Now
                  </Link>
                  <Link 
                    to="/products"
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/50 font-semibold text-lg px-8 py-4 rounded-2xl transform hover:scale-105 transition-all duration-200 animate-fade-in-up"
                    style={{ animationDelay: '0.2s' }}
                  >
                    View Deals
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-tl from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-100/20 to-yellow-100/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-700 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6 animate-fade-in-up">
              Why Choose MarketMatch?
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 font-medium leading-relaxed animate-fade-in-up bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                Experience the future of online shopping with our innovative platform designed for modern consumers
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white/80 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-white/50 animate-fade-in-up">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-indigo-600 transition-colors">Smart Comparison</h3>
              <p className="text-gray-600 leading-relaxed">
                Compare products side-by-side with our unique comparison tool to make informed decisions.
              </p>
            </div>

            <div className="group bg-white/80 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-white/50 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-600 transition-colors">Trusted Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                Every vendor is carefully vetted and every product is quality-assured for your peace of mind.
              </p>
            </div>

            <div className="group bg-white/80 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-white/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-orange-600 transition-colors">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Experience blazing fast product search and seamless shopping with our optimized platform.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="gradient-secondary bg-pattern-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white drop-shadow-lg mb-6 animate-fade-in-up">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/95 mb-8 max-w-2xl mx-auto font-medium drop-shadow animate-fade-in-up">
            Join thousands of satisfied customers and trusted vendors on MarketMatch
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up">
            <Link 
              to="/products" 
              className="btn-accent text-lg px-8 py-4 transform hover:scale-105 active:scale-95"
            >
              Explore Products
            </Link>
            <Link 
              to="/register" 
              className="btn-outline text-lg px-8 py-4 transform hover:scale-105 active:scale-95"
            >
              Become a Vendor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;