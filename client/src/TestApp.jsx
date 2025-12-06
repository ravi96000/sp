function TestApp() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flexDirection: 'column',
      color: 'white',
      fontFamily: 'Poppins, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🇱🇰 Sri Lanka Donation Tracker</h1>
      <p style={{ fontSize: '1.5rem', color: '#FFB81C' }}>React is working!</p>
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <a href="/" style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg, #8B0000, #FF6B35)', borderRadius: '12px', color: 'white', textDecoration: 'none' }}>Home</a>
        <a href="/donate" style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg, #8B0000, #FF6B35)', borderRadius: '12px', color: 'white', textDecoration: 'none' }}>Donate</a>
        <a href="/admin" style={{ padding: '1rem 2rem', background: 'linear-gradient(135deg, #8B0000, #FF6B35)', borderRadius: '12px', color: 'white', textDecoration: 'none' }}>Admin</a>
      </div>
    </div>
  );
}

export default TestApp;
