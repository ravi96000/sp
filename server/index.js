import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'donation_tracker',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all approved donations (public)
app.get('/api/donations', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, donor_name, amount, message, category, is_anonymous, created_at FROM donations WHERE status = "approved" ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get donation statistics
app.get('/api/donations/stats', async (req, res) => {
  try {
    const [totalResult] = await pool.query(
      'SELECT SUM(amount) as total, COUNT(*) as count FROM donations WHERE status = "approved"'
    );
    const [categoryResult] = await pool.query(
      'SELECT category, SUM(amount) as total, COUNT(*) as count FROM donations WHERE status = "approved" GROUP BY category ORDER BY total DESC'
    );
    const [recentResult] = await pool.query(
      'SELECT id, donor_name, amount, is_anonymous, created_at FROM donations WHERE status = "approved" ORDER BY created_at DESC LIMIT 5'
    );
    
    res.json({
      total: totalResult[0].total || 0,
      count: totalResult[0].count || 0,
      byCategory: categoryResult,
      recent: recentResult
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit a new donation (public)
app.post('/api/donations', async (req, res) => {
  try {
    const { donor_name, amount, message, category, phone, email, is_anonymous } = req.body;
    
    if (!donor_name || !amount) {
      return res.status(400).json({ error: 'Donor name and amount are required' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO donations (donor_name, amount, message, category, phone, email, is_anonymous, status) VALUES (?, ?, ?, ?, ?, ?, ?, "pending")',
      [donor_name, amount, message || '', category || 'General', phone || '', email || '', is_anonymous || false]
    );
    
    res.status(201).json({ 
      id: result.insertId, 
      message: 'Donation submitted successfully! It will appear after admin approval.' 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin login
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const [rows] = await pool.query(
      'SELECT id, username FROM admin_users WHERE username = ? AND password = ?',
      [username, password]
    );
    
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ success: true, user: rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all donations (admin)
app.get('/api/admin/donations', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM donations ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add donation (admin)
app.post('/api/admin/donations', async (req, res) => {
  try {
    const { donor_name, amount, message, category, phone, email, is_anonymous, status } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO donations (donor_name, amount, message, category, phone, email, is_anonymous, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [donor_name, amount, message || '', category || 'General', phone || '', email || '', is_anonymous || false, status || 'approved']
    );
    
    res.status(201).json({ id: result.insertId, message: 'Donation added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update donation status (admin)
app.patch('/api/admin/donations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, donor_name, amount, message, category } = req.body;
    
    let query = 'UPDATE donations SET ';
    const params = [];
    const updates = [];
    
    if (status) { updates.push('status = ?'); params.push(status); }
    if (donor_name) { updates.push('donor_name = ?'); params.push(donor_name); }
    if (amount) { updates.push('amount = ?'); params.push(amount); }
    if (message !== undefined) { updates.push('message = ?'); params.push(message); }
    if (category) { updates.push('category = ?'); params.push(category); }
    
    query += updates.join(', ') + ' WHERE id = ?';
    params.push(id);
    
    await pool.query(query, params);
    res.json({ message: 'Donation updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete donation (admin)
app.delete('/api/admin/donations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM donations WHERE id = ?', [id]);
    res.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
