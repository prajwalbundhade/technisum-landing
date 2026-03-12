import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Send } from 'lucide-react';

const revenueOptions = [
  'Under ₹1 Lakh',
  '₹1L - ₹5L',
  '₹5L - ₹20L',
  '₹20L - ₹50L',
  '₹50L+',
];

const budgetOptions = [
  'Under ₹30,000',
  '₹30K - ₹1L',
  '₹1L - ₹3L',
  '₹3L - ₹5L',
  '₹5L+',
];

const referralOptions = [
  'Google Search',
  'Instagram / Facebook',
  'Word of Mouth',
  'LinkedIn',
  'Other',
];

function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    website: '',
    revenue: '',
    budget: '',
    problems: '',
    referral: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 bg-gray-50 py-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-2 rounded-full mb-4 border border-blue-100">
              📅 Limited Spots Available
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Book Your Growth Call
            </h1>
            <p className="text-gray-500 text-base">
              Fill in the details below and our team will connect with you within 24 hours to discuss how we can scale your brand.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rohan Mehta"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Website */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Website URL
                </label>
                <input
                  type="url"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://yourstore.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Revenue */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Current Monthly Revenue <span className="text-red-500">*</span>
                </label>
                <select
                  name="revenue"
                  required
                  value={form.revenue}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Select monthly revenue</option>
                  {revenueOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Ad Budget */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Monthly Ad Budget <span className="text-red-500">*</span>
                </label>
                <select
                  name="budget"
                  required
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Select ad budget</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Problems */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  What Problems Are You Facing? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="problems"
                  required
                  rows={4}
                  value={form.problems}
                  onChange={handleChange}
                  placeholder="Describe your current marketing challenges, goals, or pain points..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Referral */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  How Did You Hear About Us?
                </label>
                <select
                  name="referral"
                  value={form.referral}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Select source</option>
                  {referralOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold text-sm py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100 mt-2"
              >
                Book a Strategic Call
                <Send size={16} />
              </button>
            </form>
          </div>

          {/* Trust Note */}
          <p className="text-center text-xs text-gray-400 mt-6">
            🔒 Your information is 100% confidential. No spam, ever.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ContactPage;
