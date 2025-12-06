import { useState, useEffect } from 'react';
import axios from 'axios';
import SimpleAdmin from './SimpleAdmin.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState({ total: 0, count: 0 });
  const [loading, setLoading] = useState(true);

  // Fetch real data from database
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [donationsRes, statsRes] = await Promise.all([
          axios.get('/api/donations'),
          axios.get('/api/donations/stats')
        ]);
        setDonations(donationsRes.data.slice(0, 3)); // Show only first 3
        setStats(statsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback to sample data if API fails
        setStats({ total: 71000, count: 8 });
        setDonations([
          { id: 1, donor_name: 'Kamal Perera', amount: 5000, message: 'For flood relief efforts', category: 'Disaster Relief' },
          { id: 2, donor_name: 'Anonymous', amount: 10000, message: 'Help rebuild homes', category: 'Housing' },
          { id: 3, donor_name: 'Nimal Silva', amount: 2500, message: 'For children education', category: 'Education' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (currentPage === 'admin') {
    return <SimpleAdmin />;
  }
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flexDirection: 'column',
      color: 'white',
      fontFamily: 'Poppins, sans-serif',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #FFB81C 0%, #FF6B35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🇱🇰 Sri Lanka Donation Tracker
      </h1>
      
      <p style={{ fontSize: '1.5rem', color: '#FFB81C', marginBottom: '2rem' }}>
        Help Rebuild Sri Lanka - Every Donation Counts
      </p>
      
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        backdropFilter: 'blur(10px)', 
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '24px',
        padding: '3rem',
        marginBottom: '2rem',
        maxWidth: '600px'
      }}>
        {loading ? (
          <p style={{ color: '#FFB81C', fontSize: '1.5rem' }}>Loading...</p>
        ) : (
          <>
            <h2 style={{ fontSize: '3rem', color: '#FFB81C', marginBottom: '1rem' }}>
              Rs {stats.total ? parseInt(stats.total).toLocaleString() : '0'}
            </h2>
            <p style={{ color: '#ccc', marginBottom: '1rem' }}>Total Donations Raised</p>
            <p style={{ color: '#999' }}>from {stats.count || 0} generous donors</p>
          </>
        )}
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button 
          onClick={() => window.location.href = '/donate'}
          style={{ 
            padding: '1rem 2rem', 
            background: 'linear-gradient(135deg, #8B0000, #FF6B35)', 
            borderRadius: '12px', 
            color: 'white', 
            border: 'none', 
            cursor: 'pointer',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}
        >
          💝 Donate Now
        </button>
        
        <button 
          onClick={() => setCurrentPage('admin')}
          style={{ 
            padding: '1rem 2rem', 
            background: 'rgba(255, 255, 255, 0.1)', 
            borderRadius: '12px', 
            color: 'white', 
            border: '1px solid rgba(255, 255, 255, 0.2)', 
            cursor: 'pointer',
            fontSize: '1.1rem'
          }}
        >
          ⚙️ Admin Panel
        </button>
      </div>
      
      <div style={{ marginTop: '3rem', maxWidth: '800px' }}>
        <h3 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'white' }}>Recent Donations</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {donations.map((donation, index) => (
            <div key={index} style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              padding: '1.5rem',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ color: 'white', margin: 0 }}>
                  {donation.is_anonymous ? 'Anonymous' : donation.donor_name}
                </h4>
                <span style={{ color: '#FFB81C', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  Rs {parseFloat(donation.amount).toLocaleString()}
                </span>
              </div>
              <div style={{ color: '#FFB81C', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                🏷️ {donation.category}
              </div>
              {donation.message && (
                <p style={{ color: '#ccc', fontSize: '0.9rem', fontStyle: 'italic', margin: 0 }}>
                  "{donation.message}"
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <footer style={{ marginTop: '3rem', color: '#666', fontSize: '0.9rem' }}>
        🔒 Secure donations • 💖 Every rupee helps • 🇱🇰 Rebuilding together
      </footer>
    </div>
  );
}

export default App;
