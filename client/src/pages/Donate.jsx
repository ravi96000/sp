import { useState } from 'react';
import { Heart, User, Mail, Phone, MessageCircle, Tag, CheckCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';

const categories = [
  'General',
  'Disaster Relief',
  'Education',
  'Healthcare',
  'Housing',
  'Food & Supplies',
  'Infrastructure'
];

const suggestedAmounts = [1000, 2500, 5000, 10000, 25000, 50000];

function Donate() {
  const [formData, setFormData] = useState({
    donor_name: '',
    amount: '',
    message: '',
    category: 'General',
    phone: '',
    email: '',
    is_anonymous: false
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAmountClick = (amount) => {
    setFormData(prev => ({ ...prev, amount: amount.toString() }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/donations', {
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setSuccess(true);
      setFormData({
        donor_name: '',
        amount: '',
        message: '',
        category: 'General',
        phone: '',
        email: '',
        is_anonymous: false
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit donation');
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-LK').format(amount);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-3xl p-12 text-center max-w-lg">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Thank You!</h2>
          <p className="text-gray-300 mb-6">
            Your donation has been submitted successfully. It will appear on the home page after admin approval.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setSuccess(false)}
              className="gradient-btn px-6 py-3 rounded-xl text-white font-semibold"
            >
              Make Another Donation
            </button>
            <a
              href="/"
              className="glass px-6 py-3 rounded-xl text-white font-semibold hover:bg-white/20 transition-all"
            >
              Go Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full mb-6">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Make a <span className="gradient-text">Donation</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Your generosity helps rebuild lives and communities across Sri Lanka. 
            Every contribution, big or small, makes a difference.
          </p>
        </div>

        {/* Donation Form */}
        <div className="glass rounded-3xl p-8 md:p-12">
          {error && (
            <div className="flex items-center gap-3 bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <p className="text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Amount Selection */}
            <div>
              <label className="block text-white font-semibold mb-4">
                Select Amount (Rs)
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-4">
                {suggestedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handleAmountClick(amount)}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      formData.amount === amount.toString()
                        ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                        : 'glass text-white hover:bg-white/20'
                    }`}
                  >
                    {formatAmount(amount)}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">Rs</span>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Enter custom amount"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  required
                  min="1"
                />
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="donor_name"
                  value={formData.donor_name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white font-semibold mb-2">
                  <Tag className="w-4 h-4 inline mr-2" />
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-gray-800">{cat}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-white font-semibold mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-white font-semibold mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+94 XX XXX XXXX"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-semibold mb-2">
                <MessageCircle className="w-4 h-4 inline mr-2" />
                Message (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Leave a message of support..."
                rows="4"
                className="w-full bg-white/10 border border-white/20 rounded-xl py-4 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors resize-none"
              />
            </div>

            {/* Anonymous Option */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="is_anonymous"
                id="is_anonymous"
                checked={formData.is_anonymous}
                onChange={handleChange}
                className="w-5 h-5 rounded border-white/20 bg-white/10 text-orange-500 focus:ring-orange-500"
              />
              <label htmlFor="is_anonymous" className="text-gray-300">
                Make my donation anonymous (your name won't be displayed publicly)
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-btn py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  <span>Complete Donation</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            🔒 Your information is secure and will only be used for donation purposes
          </p>
        </div>
      </div>
    </div>
  );
}

export default Donate;
