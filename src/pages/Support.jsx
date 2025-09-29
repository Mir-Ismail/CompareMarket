import React, { useState } from 'react';

const Support = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // In a real app, POST to backend or support system
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="gradient-primary bg-pattern py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center">Customer Support</h1>
          <p className="text-white/90 text-center mt-2">We typically respond within 24 hours.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <div className="glass rounded-2xl p-6 shadow-lg">
          {sent ? (
            <div className="alert-success">Thanks! Your message has been sent.</div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="form-input" name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
                <input className="form-input" type="email" name="email" placeholder="Your email" value={form.email} onChange={onChange} required />
              </div>
              <input className="form-input" name="subject" placeholder="Subject" value={form.subject} onChange={onChange} required />
              <textarea className="form-input" name="message" placeholder="How can we help?" rows={5} value={form.message} onChange={onChange} required />
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;


