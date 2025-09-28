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
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
              Discover our handpicked selection of premium products from trusted vendors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div 
                key={index}
                className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl smooth-transition animate-fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-teal-600">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <Link
                      to="/products"
                      className="btn-secondary text-sm px-4 py-2 transform hover:scale-105"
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
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
              Explore our diverse range of product categories to find exactly what you need
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to="/products"
                className="relative group glass rounded-2xl overflow-hidden shadow-lg hover:shadow-xl smooth-transition animate-slide-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                    <p className="text-white/90 mb-2">{category.description}</p>
                    <span className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      {category.itemCount}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="relative h-64 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(/attached_assets/stock_images/fashion_clothing_acc_1239c6e5.jpg)` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-4xl font-bold mb-4 animate-fade-in-up">
                Special Offers Available
              </h2>
              <p className="text-xl mb-6 animate-fade-in-up">
                Get up to 50% off on selected items. Limited time offer!
              </p>
              <Link 
                to="/products"
                className="btn-accent text-lg px-8 py-4 transform hover:scale-105 active:scale-95 animate-fade-in-up"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
              Why Choose MarketMatch?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up">
              Experience the future of online shopping with our innovative platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8 text-center shadow-lg hover:shadow-xl smooth-transition animate-slide-in-left">
              <div className="w-16 h-16 mx-auto mb-6 gradient-secondary rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Smart Comparison</h3>
              <p className="text-gray-600 leading-relaxed">
                Compare products side-by-side with our unique comparison tool to make informed decisions.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center shadow-lg hover:shadow-xl smooth-transition animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 mx-auto mb-6 gradient-accent rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Trusted Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                Every vendor is carefully vetted and every product is quality-assured for your peace of mind.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center shadow-lg hover:shadow-xl smooth-transition animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 mx-auto mb-6 gradient-tertiary rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Lightning Fast</h3>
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