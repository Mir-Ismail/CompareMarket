import React from 'react';

const faqs = [
  { q: 'How do I compare products?', a: 'Open Products, add items to comparison using the bar icon, then visit Compare.' },
  { q: 'How do vendors get approved?', a: 'Admins review vendor registrations and approve accounts before products go live.' },
  { q: 'How can I track my order?', a: 'Go to your orders page; vendors and admin can update statuses and tracking numbers.' },
];

const Help = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center">Help Center</h1>
          <p className="text-white/90 text-center mt-2">Answers to common questions</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="grid grid-cols-1 gap-4">
          {faqs.map((f, i) => (
            <div key={i} className="glass rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{f.q}</h3>
              <p className="text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;


