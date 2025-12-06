import { useState, useEffect } from 'react';
import { Lock, LogOut, Plus, Check, X, Trash2, Edit2, Users, Heart, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';

const categories = ['General', 'Disaster Relief', 'Education', 'Healthcare', 'Housing', 'Food & Supplies', 'Infrastructure'];

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDonation, setNewDonation] = useState({
    donor_name: '', amount: '', message: '', category: 'General', status: 'approved'
  });

  useEffect(() => {
    const admin = localStorage.getItem('admin');
    if (admin) setIsLoggedIn(true);
  }, []);

  useEffect(() => {
    if (isLoggedIn) fetchDonations();
  }, [isLoggedIn]);

  const fetchDonations = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/donations');
      setDonations(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/admin/login', loginData);
      if (res.data.success) {
        localStorage.setItem('admin', JSON.stringify(res.data.user));
        setIsLoggedIn(true);
        setLoginError('');
      }
    } catch (err) {
      setLoginError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin');
    setIsLoggedIn(false);
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/admin/donations/${id}`, { status });
      fetchDonations();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteDonation = async (id) => {
    if (!confirm('Delete this donation?')) return;
    try {
      await axios.delete(`/api/admin/donations/${id}`);
      fetchDonations();
    } catch (err) {
      console.error(err);
    }
  };

  const addDonation = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/donations', { ...newDonation, amount: parseFloat(newDonation.amount) });
      setNewDonation({ donor_name: '', amount: '', message: '', category: 'General', status: 'approved' });
      setShowAddForm(false);
      fetchDonations();
    } catch (err) {
      console.error(err);
    }
  };

  const formatAmount = (amount) => new Intl.NumberFormat('en-LK').format(amount);
  const formatDate = (date) => new Date(date).toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' });

  const stats = {
    total: donations.filter(d => d.status === 'approved').reduce((sum, d) => sum + parseFloat(d.amount), 0),
    pending: donations.filter(d => d.status === 'pending').length,
    approved: donations.filter(d => d.status === 'approved').length
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass rounded-3xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Admin Login</h2>
            <p className="text-gray-400 text-sm mt-1">Enter your credentials</p>
          </div>
          {loginError && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3 mb-4 text-red-400 text-center text-sm">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              required
            />
            <button type="submit" className="w-full gradient-btn py-3 rounded-xl text-white font-semibold">
              Login
            </button>
          </form>
          <p className="text-gray-500 text-xs text-center mt-4">Default: admin / admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-400">Manage donations</p>
          </div>
          <button onClick={handleLogout} className="glass px-4 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/20 flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Approved</p>
                <p className="text-2xl font-bold gradient-text">Rs {formatAmount(stats.total)}</p>
              </div>
              <Heart className="w-10 h-10 text-red-500" />
            </div>
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-500" />
            </div>
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Approved</p>
                <p className="text-2xl font-bold text-green-400">{stats.approved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>
        </div>

        {/* Add Button */}
        <button onClick={() => setShowAddForm(!showAddForm)} className="gradient-btn px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2 mb-6">
          <Plus className="w-5 h-5" /> Add Donation
        </button>

        {/* Add Form */}
        {showAddForm && (
          <div className="glass rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4">Add New Donation</h3>
            <form onSubmit={addDonation} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Donor Name"
                value={newDonation.donor_name}
                onChange={(e) => setNewDonation({ ...newDonation, donor_name: e.target.value })}
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                required
              />
              <input
                type="number"
                placeholder="Amount (Rs)"
                value={newDonation.amount}
                onChange={(e) => setNewDonation({ ...newDonation, amount: e.target.value })}
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                required
              />
              <select
                value={newDonation.category}
                onChange={(e) => setNewDonation({ ...newDonation, category: e.target.value })}
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-orange-500"
              >
                {categories.map(cat => <option key={cat} value={cat} className="bg-gray-800">{cat}</option>)}
              </select>
              <select
                value={newDonation.status}
                onChange={(e) => setNewDonation({ ...newDonation, status: e.target.value })}
                className="bg-white/10 border border-white/20 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-orange-500"
              >
                <option value="approved" className="bg-gray-800">Approved</option>
                <option value="pending" className="bg-gray-800">Pending</option>
              </select>
              <input
                type="text"
                placeholder="Message (optional)"
                value={newDonation.message}
                onChange={(e) => setNewDonation({ ...newDonation, message: e.target.value })}
                className="md:col-span-2 lg:col-span-3 bg-white/10 border border-white/20 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
              <button type="submit" className="gradient-btn py-2 rounded-lg text-white font-semibold">
                Add Donation
              </button>
            </form>
          </div>
        )}

        {/* Donations Table */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Donor</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Amount</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Category</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Date</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-8 text-gray-400">Loading...</td></tr>
                ) : donations.length === 0 ? (
                  <tr><td colSpan="6" className="text-center py-8 text-gray-400">No donations yet</td></tr>
                ) : (
                  donations.map((d) => (
                    <tr key={d.id} className="border-t border-white/10 hover:bg-white/5">
                      <td className="py-4 px-4">
                        <p className="text-white font-medium">{d.is_anonymous ? 'Anonymous' : d.donor_name}</p>
                        {d.message && <p className="text-gray-500 text-xs truncate max-w-[200px]">{d.message}</p>}
                      </td>
                      <td className="py-4 px-4 text-white font-semibold">Rs {formatAmount(d.amount)}</td>
                      <td className="py-4 px-4"><span className="text-yellow-400 text-sm bg-yellow-400/10 px-2 py-1 rounded">{d.category}</span></td>
                      <td className="py-4 px-4 text-gray-400 text-sm">{formatDate(d.created_at)}</td>
                      <td className="py-4 px-4">
                        <span className={`text-xs px-2 py-1 rounded ${
                          d.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                          d.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {d.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          {d.status !== 'approved' && (
                            <button onClick={() => updateStatus(d.id, 'approved')} className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30" title="Approve">
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          {d.status !== 'rejected' && (
                            <button onClick={() => updateStatus(d.id, 'rejected')} className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30" title="Reject">
                              <X className="w-4 h-4" />
                            </button>
                          )}
                          <button onClick={() => deleteDonation(d.id)} className="p-2 rounded-lg bg-gray-500/20 text-gray-400 hover:bg-gray-500/30" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
