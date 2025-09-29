import React from 'react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center">Privacy Policy</h1>
          <p className="text-white/90 text-center mt-2">How we collect and use your data</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="glass rounded-2xl p-6 shadow-lg space-y-4 text-gray-700">
          <p>We collect account information (name, email, role) to provide authentication and role-based access. We store orders, products, and reviews to enable marketplace features. Passwords are hashed; tokens are signed with a secret and expire per configuration.</p>
          <p>We use cookies/local storage to keep you signed in. We do not sell your data. Vendors can access only their own products and orders; admins can access all records for moderation.</p>
          <p>You may request deletion of your account by emailing support@marketmatch.com. Some records may be retained for legal or fraud-prevention purposes.</p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;


