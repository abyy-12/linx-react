-- PostgreSQL Database Setup Script

-- Create types for ENUMs if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'quote_status') THEN
        CREATE TYPE quote_status AS ENUM ('new', 'read', 'replied', 'archived');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'application_status') THEN
        CREATE TYPE application_status AS ENUM ('new', 'reviewed', 'contacted', 'archived');
    END IF;
END $$;

-- Table for admin users
CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for quote requests
CREATE TABLE IF NOT EXISTS quote_requests (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    service VARCHAR(100) NOT NULL,
    message TEXT,
    ip_address VARCHAR(45),
    status quote_status DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for career applications
CREATE TABLE IF NOT EXISTS career_applications (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    position VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    experience VARCHAR(100) NOT NULL,
    cover_letter TEXT,
    resume_path VARCHAR(255),
    ip_address VARCHAR(45),
    status application_status DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    status quote_status DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for working hours
CREATE TABLE IF NOT EXISTS working_hours (
    id SERIAL PRIMARY KEY,
    day VARCHAR(15) NOT NULL UNIQUE,
    open_time VARCHAR(10) DEFAULT '9:00 AM',
    close_time VARCHAR(10) DEFAULT '6:00 PM',
    is_closed SMALLINT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for site settings
CREATE TABLE IF NOT EXISTS site_settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(50) NOT NULL UNIQUE,
    setting_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial data
INSERT INTO admin_users (username, password) 
VALUES ('admin', '$2y$10$mC7pWDNse95.0F5e4WsnCuUuWfV.G.B.B.B.B.B.B.B.B.B.B')
ON CONFLICT (username) DO NOTHING;

INSERT INTO working_hours (day, open_time, close_time, is_closed) VALUES 
('Monday', '8:00 AM', '6:00 PM', 0),
('Tuesday', '8:00 AM', '6:00 PM', 0),
('Wednesday', '8:00 AM', '6:00 PM', 0),
('Thursday', '8:00 AM', '6:00 PM', 0),
('Friday', '8:00 AM', '12:00 PM', 0),
('Saturday', '8:00 AM', '6:00 PM', 0),
('Sunday', 'Closed', 'Closed', 1)
ON CONFLICT (day) DO NOTHING;

INSERT INTO site_settings (setting_key, setting_value) VALUES 
('working_hours_display', 'Mon-Sat: 8:00 AM - 6:00 PM, Fri: 8:00 AM - 12:00 PM, Sun: Closed'),
('company_phone', '+971 50 832 5721'),
('company_email', 'infolinxtransport@gmail.com'),
('company_address', 'M44, Musaffah, Abu Dhabi')
ON CONFLICT (setting_key) DO NOTHING;
