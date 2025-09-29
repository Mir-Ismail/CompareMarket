import React from 'react';

const Shipping = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center">Shipping Information</h1>
          <p className="text-white/90 text-center mt-2">Delivery options and timelines</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="glass rounded-2xl p-6 shadow-lg space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Standard Shipping</h3>
            <p className="text-gray-700">3-7 business days depending on your location. Tracking provided when available.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Express Shipping</h3>
            <p className="text-gray-700">1-3 business days for eligible items and regions.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Vendor Fulfillment</h3>
            <p className="text-gray-700">Items ship directly from vendors; multi-vendor orders may arrive in separate packages.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;


