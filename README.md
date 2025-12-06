# 🇱🇰 Sri Lanka Donation Tracker

A beautiful donation tracking system for Sri Lanka with real-time updates, public donation form, and admin panel.

## Features

- **Home Page**: Display all donations with total amount in Rs
- **Donate Page**: Public form for people to make donations
- **Admin Panel**: Add, edit, and manage donations

## Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Express.js
- **Database**: MySQL

## Setup

### 1. Database Setup

Create a MySQL database and run the SQL script:

```sql
CREATE DATABASE donation_tracker;
USE donation_tracker;

CREATE TABLE donations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  donor_name VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  message TEXT,
  category VARCHAR(100),
  is_anonymous BOOLEAN DEFAULT FALSE,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default admin: admin / admin123
INSERT INTO admin_users (username, password) VALUES ('admin', 'admin123');
```

### 2. Install Dependencies

```bash
npm run install-all
```

### 3. Configure Environment

Edit `server/.env` with your MySQL credentials.

### 4. Run the Application

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Pages

- `/` - Home page with donation list
- `/donate` - Public donation form
- `/admin` - Admin login and dashboard
