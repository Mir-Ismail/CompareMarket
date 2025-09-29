import React from 'react';

const Returns = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center">Returns & Refunds</h1>
          <p className="text-white/90 text-center mt-2">Our policy and process</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="glass rounded-2xl p-6 shadow-lg space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Return Window</h3>
            <p className="text-gray-700">Items can be returned within 14 days of delivery if unused and in original packaging.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">How to Start a Return</h3>
            <p className="text-gray-700">Contact the vendor via your order details or email support. We will provide a return label if eligible.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Refunds</h3>
            <p className="text-gray-700">Refunds are issued to the original payment method after inspection of the returned item.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;


