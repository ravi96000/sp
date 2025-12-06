import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, TrendingUp, Target, ArrowRight, Sparkles } from 'lucide-react';
import axios from 'axios';
import DonationCard from '../components/DonationCard';
import StatsCard from '../components/StatsCard';
import LoadingSpinner from '../components/LoadingSpinner';

function Home() {
  // Static sample data for testing
  const donations = [
    {
      id: 1,
      donor_name: "Kamal Perera",
      amount: "5000.00",
      message: "For flood relief efforts",
      category: "Disaster Relief",
      is_anonymous: 0,
      created_at: "2025-12-06T16:11:27.000Z"
    },
    {
      id: 2,
      donor_name: "Anonymous",
      amount: "10000.00",
      message: "Help rebuild homes",
      category: "Housing",
      is_anonymous: 0,
      created_at: "2025-12-06T16:11:27.000Z"
    },
    {
      id: 3,
      donor_name: "Nimal Silva",
      amount: "2500.00",
      message: "For children education",
      category: "Education",
      is_anonymous: 0,
      created_at: "2025-12-06T16:11:27.000Z"
    }
  ];

  const stats = {
    total: 71000,
    count: 8,
    byCategory: [
      { category: "Infrastructure", total: 20000, count: 1 },
      { category: "Healthcare", total: 15000, count: 1 },
      { category: "Education", total: 10500, count: 2 },
      { category: "Housing", total: 10000, count: 1 },
      { category: "Food & Supplies", total: 7500, count: 1 },
      { category: "Disaster Relief", total: 5000, count: 1 }
    ]
  };

  const loading = false;
  const error = null;

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-LK').format(amount);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Error Banner */}
      {error && (
        <div className="bg-yellow-500/20 border-b border-yellow-500/50 px-4 py-3 text-center">
          <p className="text-yellow-400 text-sm">⚠️ {error}</p>
        </div>
      )}
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-orange-900/20" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 text-sm">Together We Can Make a Difference</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Help Rebuild
              <span className="block gradient-text">Sri Lanka</span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Join thousands of generous donors supporting communities across Sri Lanka. 
              Every rupee counts towards building a brighter future.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/donate"
                className="gradient-btn px-8 py-4 rounded-xl text-white font-semibold flex items-center space-x-2 shadow-lg"
              >
                <Heart className="w-5 h-5" />
                <span>Donate Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#donations"
                className="glass px-8 py-4 rounded-xl text-white font-semibold hover:bg-white/20 transition-all"
              >
                View All Donations
              </a>
            </div>
          </div>
          
          {/* Total Amount Display */}
          {stats && (
            <div className="mt-16 text-center">
              <div className="inline-block glass rounded-3xl p-8 animate-float">
                <p className="text-gray-400 text-lg mb-2">Total Donations Raised</p>
                <p className="text-5xl md:text-6xl font-bold gradient-text">
                  <span className="rupee-symbol">Rs </span>
                  {formatAmount(stats.total)}
                </p>
                <p className="text-gray-400 mt-2">
                  from <span className="text-white font-semibold">{stats.count}</span> generous donors
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                icon={Heart}
                title="Total Raised"
                value={`Rs ${formatAmount(stats.total)}`}
                color="from-red-500 to-pink-500"
              />
              <StatsCard
                icon={Users}
                title="Total Donors"
                value={stats.count}
                color="from-blue-500 to-cyan-500"
              />
              <StatsCard
                icon={TrendingUp}
                title="Categories"
                value={stats.byCategory?.length || 0}
                color="from-green-500 to-emerald-500"
              />
              <StatsCard
                icon={Target}
                title="Goal Progress"
                value={`${Math.min(100, Math.round((stats.total / 1000000) * 100))}%`}
                subtitle="Target: Rs 1,000,000"
                color="from-purple-500 to-violet-500"
              />
            </div>
          </div>
        </section>
      )}

      {/* Category Breakdown */}
      {stats?.byCategory && stats.byCategory.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Donations by <span className="gradient-text">Category</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {stats.byCategory.map((cat, index) => (
                <div key={index} className="glass rounded-xl p-4 text-center card-hover">
                  <p className="text-2xl font-bold text-white">Rs {formatAmount(cat.total)}</p>
                  <p className="text-yellow-400 text-sm mt-1">{cat.category}</p>
                  <p className="text-gray-500 text-xs">{cat.count} donations</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Donations */}
      <section id="donations" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">
              Recent <span className="gradient-text">Donations</span>
            </h2>
            <Link
              to="/donate"
              className="gradient-btn px-6 py-2 rounded-lg text-white text-sm font-semibold flex items-center space-x-2"
            >
              <Heart className="w-4 h-4" />
              <span>Make a Donation</span>
            </Link>
          </div>
          
          {donations.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <Heart className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No donations yet. Be the first to donate!</p>
              <Link
                to="/donate"
                className="inline-block mt-4 gradient-btn px-6 py-3 rounded-lg text-white font-semibold"
              >
                Donate Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donations.map((donation) => (
                <DonationCard key={donation.id} donation={donation} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20" />
            <div className="relative">
              <Heart className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
              <h2 className="text-4xl font-bold text-white mb-4">
                Every Donation Makes a Difference
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Your contribution helps families rebuild their lives, children continue their education, 
                and communities recover from hardship.
              </p>
              <Link
                to="/donate"
                className="inline-flex items-center space-x-2 gradient-btn px-10 py-4 rounded-xl text-white font-semibold text-lg"
              >
                <Heart className="w-6 h-6" />
                <span>Donate Today</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
