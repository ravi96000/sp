import { useState, useEffect } from 'react';
import axios from 'axios';

function SimpleAdmin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [donations, setDonations] = useState([]);
  const [newDonation, setNewDonation] = useState({ donor_name: '', amount: '', category: 'General', message: '' });
  const [loading, setLoading] = useState(false);

  // Fetch donations from database
  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/donations');
      setDonations(response.data);
    } catch (error) {
      console.error('Error fetching donations:', error);
      alert('Error loading donations from database');
    } finally {
      setLoading(false);
    }
  };

  // Load donations when logged in
  useEffect(() => {
    if (isLoggedIn) {
      fetchDonations();
    }
  }, [isLoggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/admin/login', loginData);
      if (response.data.success) {
        setIsLoggedIn(true);
        alert('Login successful!');
      }
    } catch (error) {
      alert('Invalid credentials! Use: admin / admin123');
    }
  };

  const addDonation = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/donations', {
        ...newDonation,
        amount: parseFloat(newDonation.amount),
        status: 'approved'
      });
      setNewDonation({ donor_name: '', amount: '', category: 'General', message: '' });
      alert('Donation added successfully!');
      fetchDonations(); // Refresh the list
    } catch (error) {
      alert('Error adding donation');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/admin/donations/${id}`, { status });
      fetchDonations(); // Refresh the list
    } catch (error) {
      alert('Error updating status');
    }
  };

  const deleteDonation = async (id) => {
    if (confirm('Delete this donation?')) {
      try {
        await axios.delete(`/api/admin/donations/${id}`);
        fetchDonations(); // Refresh the list
      } catch (error) {
        alert('Error deleting donation');
      }
    }
  };

  const stats = {
    total: donations.filter(d => d.status === 'approved').reduce((sum, d) => sum + d.amount, 0),
    pending: donations.filter(d => d.status === 'pending').length,
    approved: donations.filter(d => d.status === 'approved').length
  };

  if (!isLoggedIn) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'Poppins, sans-serif'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '24px',
          padding: '3rem',
          width: '100%',
          maxWidth: '400px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: 'linear-gradient(135deg, #8B0000, #FF6B35)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '2rem'
            }}>
              🔐
            </div>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>Admin Login</h2>
            <p style={{ color: '#ccc', margin: '0.5rem 0 0' }}>Enter your credentials</p>
          </div>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '1rem',
                color: 'white',
                fontSize: '1rem'
              }}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '1rem',
                color: 'white',
                fontSize: '1rem'
              }}
              required
            />
            <button 
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #8B0000, #FF6B35)',
                border: 'none',
                borderRadius: '12px',
                padding: '1rem',
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Login
            </button>
          </form>
          
          <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem', marginTop: '1rem' }}>
            Default: admin / admin123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      color: 'white',
      fontFamily: 'Poppins, sans-serif'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Admin Dashboard</h1>
          <p style={{ color: '#ccc', margin: '0.5rem 0 0' }}>Manage donations</p>
        </div>
        <button 
          onClick={() => setIsLoggedIn(false)}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            padding: '0.75rem 1.5rem',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          🚪 Logout
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
          <div style={{ color: '#FFB81C', fontSize: '1.5rem', fontWeight: 'bold' }}>Rs {stats.total.toLocaleString()}</div>
          <div style={{ color: '#ccc', fontSize: '0.9rem' }}>Total Approved</div>
        </div>
        
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
          <div style={{ color: '#FFB81C', fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.pending}</div>
          <div style={{ color: '#ccc', fontSize: '0.9rem' }}>Pending Review</div>
        </div>
        
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          padding: '1.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
          <div style={{ color: '#FFB81C', fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.approved}</div>
          <div style={{ color: '#ccc', fontSize: '0.9rem' }}>Approved</div>
        </div>
      </div>

      {/* Add Donation Form */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '16px',
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1.5rem' }}>➕ Add New Donation</h3>
        <form onSubmit={addDonation} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Donor Name"
            value={newDonation.donor_name}
            onChange={(e) => setNewDonation({ ...newDonation, donor_name: e.target.value })}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.75rem',
              color: 'white'
            }}
            required
          />
          <input
            type="number"
            placeholder="Amount (Rs)"
            value={newDonation.amount}
            onChange={(e) => setNewDonation({ ...newDonation, amount: e.target.value })}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.75rem',
              color: 'white'
            }}
            required
          />
          <select
            value={newDonation.category}
            onChange={(e) => setNewDonation({ ...newDonation, category: e.target.value })}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.75rem',
              color: 'white'
            }}
          >
            <option value="General">General</option>
            <option value="Disaster Relief">Disaster Relief</option>
            <option value="Education">Education</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Housing">Housing</option>
            <option value="Food & Supplies">Food & Supplies</option>
            <option value="Infrastructure">Infrastructure</option>
          </select>
          <button 
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #8B0000, #FF6B35)',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem',
              color: 'white',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Add Donation
          </button>
        </form>
      </div>

      {/* Donations Table */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '16px',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '1rem 2rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <h3 style={{ margin: 0, fontSize: '1.5rem' }}>📋 All Donations</h3>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Donor</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Category</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Date</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#ccc' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation) => (
                <tr key={donation.id} style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <td style={{ padding: '1rem', color: 'white' }}>{donation.donor_name}</td>
                  <td style={{ padding: '1rem', color: '#FFB81C', fontWeight: 'bold' }}>Rs {donation.amount.toLocaleString()}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      background: 'rgba(255, 184, 28, 0.2)', 
                      color: '#FFB81C', 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '4px', 
                      fontSize: '0.8rem' 
                    }}>
                      {donation.category}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: '#ccc' }}>{donation.created_at}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      background: donation.status === 'approved' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(251, 191, 36, 0.2)', 
                      color: donation.status === 'approved' ? '#22c55e' : '#fbbf24', 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '4px', 
                      fontSize: '0.8rem' 
                    }}>
                      {donation.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {donation.status !== 'approved' && (
                        <button 
                          onClick={() => updateStatus(donation.id, 'approved')}
                          style={{ 
                            background: 'rgba(34, 197, 94, 0.2)', 
                            border: 'none', 
                            borderRadius: '4px', 
                            padding: '0.25rem 0.5rem', 
                            color: '#22c55e', 
                            cursor: 'pointer' 
                          }}
                        >
                          ✅
                        </button>
                      )}
                      {donation.status !== 'rejected' && (
                        <button 
                          onClick={() => updateStatus(donation.id, 'rejected')}
                          style={{ 
                            background: 'rgba(239, 68, 68, 0.2)', 
                            border: 'none', 
                            borderRadius: '4px', 
                            padding: '0.25rem 0.5rem', 
                            color: '#ef4444', 
                            cursor: 'pointer' 
                          }}
                        >
                          ❌
                        </button>
                      )}
                      <button 
                        onClick={() => deleteDonation(donation.id)}
                        style={{ 
                          background: 'rgba(107, 114, 128, 0.2)', 
                          border: 'none', 
                          borderRadius: '4px', 
                          padding: '0.25rem 0.5rem', 
                          color: '#6b7280', 
                          cursor: 'pointer' 
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SimpleAdmin;
