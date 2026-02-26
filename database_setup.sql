-- database_setup.sql

CREATE DATABASE IF NOT EXISTS linx_admin;
USE linx_admin;

-- Table for admin users
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for quote requests
CREATE TABLE IF NOT EXISTS quote_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    service VARCHAR(100) NOT NULL,
    message TEXT,
    ip_address VARCHAR(45),
    status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for career applications
CREATE TABLE IF NOT EXISTS career_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    position VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    experience VARCHAR(100) NOT NULL,
    cover_letter TEXT,
    resume_path VARCHAR(255),
    ip_address VARCHAR(45),
    status ENUM('new', 'reviewed', 'contacted', 'archived') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(150),
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for working hours
CREATE TABLE IF NOT EXISTS working_hours (
    id INT AUTO_INCREMENT PRIMARY KEY,
    day VARCHAR(15) NOT NULL,
    open_time VARCHAR(10) DEFAULT '9:00 AM',
    close_time VARCHAR(10) DEFAULT '6:00 PM',
    is_closed TINYINT(1) DEFAULT 0
);

-- Table for site settings
CREATE TABLE IF NOT EXISTS site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(50) NOT NULL UNIQUE,
    setting_value TEXT
);

-- Seed initial data
INSERT IGNORE INTO admin_users (username, password) VALUES 
('admin', '$2y$10$mC7pWDNse95.0F5e4WsnCuUuWfV.G.B.B.B.B.B.B.B.B.B.B'); -- This is a placeholder hash for 'admin123'

INSERT IGNORE INTO working_hours (day, open_time, close_time, is_closed) VALUES 
('Monday', '8:00 AM', '6:00 PM', 0),
('Tuesday', '8:00 AM', '6:00 PM', 0),
('Wednesday', '8:00 AM', '6:00 PM', 0),
('Thursday', '8:00 AM', '6:00 PM', 0),
('Friday', '8:00 AM', '12:00 PM', 0),
('Saturday', '8:00 AM', '6:00 PM', 0),
('Sunday', 'Closed', 'Closed', 1);

INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES 
('working_hours_display', 'Mon-Sat: 8:00 AM - 6:00 PM, Fri: 8:00 AM - 12:00 PM, Sun: Closed');
-- FIXES ONLY - Run this if you already have tables with data

-- Fix contact_messages table - remove subject column
ALTER TABLE contact_messages 
DROP COLUMN IF EXISTS subject,
MODIFY COLUMN phone VARCHAR(20) NOT NULL,
MODIFY COLUMN message TEXT NOT NULL;

-- Fix career_applications table - ensure correct structure
ALTER TABLE career_applications
MODIFY COLUMN experience VARCHAR(100) NOT NULL,
ADD COLUMN IF NOT EXISTS resume_path VARCHAR(255) AFTER cover_letter;

-- Fix working hours table
ALTER TABLE working_hours
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Fix site settings table
ALTER TABLE site_settings
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Insert missing site settings if they don't exist
INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES
('company_phone', '+971 50 832 5721'),
('company_email', 'infolinxtransport@gmail.com'),
('company_address', 'M44, Musaffah, Abu Dhabi');

-- Verify the fixes
DESCRIBE contact_messages;
DESCRIBE career_applications;
DESCRIBE working_hours;