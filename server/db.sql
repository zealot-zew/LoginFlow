-- Run this in phpMyAdmin (http://localhost/phpmyadmin)
-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS student_portal;

-- Step 2: Use it
USE student_portal;

-- Step 3: Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 4 (optional): Insert a test user
-- Password is: test123  (bcrypt hash)
INSERT INTO users (name, email, password)
VALUES ('Hari Student', 'hari@school.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');
