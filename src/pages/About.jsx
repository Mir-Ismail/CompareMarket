import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About MarketMatch</h1>
            <p className="text-xl text-gray-600">Your Premium Marketplace Solution</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 mb-6">
                MarketMatch connects buyers with the best vendors, creating a seamless e-commerce 
                experience where quality products meet discerning customers. We believe in 
                empowering both sellers and buyers through innovative technology.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Product Comparison Tool
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Verified Vendor Network
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Advanced Search & Filtering
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Secure Payment Processing
                </li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why Choose Us?</h2>
              <div className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900">For Buyers</h4>
                  <p className="text-purple-700 text-sm">Compare products side-by-side, read verified reviews, and discover amazing deals from trusted vendors.</p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900">For Vendors</h4>
                  <p className="text-blue-700 text-sm">Reach more customers, manage your inventory efficiently, and grow your business with our powerful tools.</p>
                </div>
                
                <div className="bg-pink-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-pink-900">For Everyone</h4>
                  <p className="text-pink-700 text-sm">Enjoy a secure, fast, and intuitive marketplace experience designed for the modern digital economy.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ready to Get Started?</h3>
            <div className="space-x-4">
              <a 
                href="/register" 
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Join as Buyer
              </a>
              <a 
                href="/register" 
                className="inline-block bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                Become a Vendor
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;