-- Sri Lanka Donation Tracker Database Schema
-- Run this in your MySQL/phpMyAdmin

CREATE DATABASE IF NOT EXISTS donation_tracker;
USE donation_tracker;

-- Donations table
CREATE TABLE IF NOT EXISTS donations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  donor_name VARCHAR(255) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  message TEXT,
  category VARCHAR(100) DEFAULT 'General',
  phone VARCHAR(20),
  email VARCHAR(255),
  is_anonymous BOOLEAN DEFAULT FALSE,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (username: admin, password: admin123)
INSERT INTO admin_users (username, password) VALUES ('admin', 'admin123');

-- Insert sample donations for testing
INSERT INTO donations (donor_name, amount, message, category, status) VALUES
('Kamal Perera', 5000.00, 'For flood relief efforts', 'Disaster Relief', 'approved'),
('Anonymous', 10000.00, 'Help rebuild homes', 'Housing', 'approved'),
('Nimal Silva', 2500.00, 'For children education', 'Education', 'approved'),
('Saman Fernando', 15000.00, 'Medical supplies donation', 'Healthcare', 'approved'),
('Kumari Jayawardena', 7500.00, 'Food for affected families', 'Food & Supplies', 'approved'),
('Anonymous', 3000.00, 'General support', 'General', 'approved'),
('Ruwan Bandara', 20000.00, 'Rebuild community center', 'Infrastructure', 'pending'),
('Dilani Wickramasinghe', 8000.00, 'School supplies for children', 'Education', 'approved');
