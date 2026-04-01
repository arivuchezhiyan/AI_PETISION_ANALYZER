-- AI-Powered Petition Analysis and Grievance Redressal System
-- Database Schema

CREATE DATABASE IF NOT EXISTS grievance_system;
USE grievance_system;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('citizen', 'admin', 'officer') DEFAULT 'citizen',
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_created_at (created_at)
);

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    officer_email VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
);

-- Insert default departments
INSERT IGNORE INTO departments (id, name, description, officer_email) VALUES
(1, 'Water Supply', 'Water supply and management issues', 'officer.water@govt.in'),
(2, 'Road & Transport', 'Road infrastructure and public transport', 'officer.roads@govt.in'),
(3, 'Electricity', 'Electricity supply and utility complaints', 'officer.electricity@govt.in'),
(4, 'Sanitation', 'Sanitation and waste management', 'officer.sanitation@govt.in'),
(5, 'Public Safety', 'Public safety and law enforcement', 'officer.safety@govt.in'),
(6, 'Others', 'General and miscellaneous grievances', 'officer.others@govt.in');

-- Petitions table
CREATE TABLE IF NOT EXISTS petitions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    petition_id VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT NOT NULL,
    category VARCHAR(100),
    department_id INT,
    urgency_level ENUM('low', 'medium', 'high') DEFAULT 'low',
    status ENUM('received', 'in_process', 'resolved') DEFAULT 'received',
    ai_confidence FLOAT DEFAULT 0.0,
    is_duplicate BOOLEAN DEFAULT FALSE,
    image_path VARCHAR(500),
    voice_path VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
    INDEX idx_petition_id (petition_id),
    INDEX idx_user_id (user_id),
    INDEX idx_department_id (department_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_urgency_level (urgency_level)
);

-- Petition updates/comments table
CREATE TABLE IF NOT EXISTS petition_updates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    petition_id INT NOT NULL,
    updated_by INT NOT NULL,
    comment LONGTEXT NOT NULL,
    status ENUM('received', 'in_process', 'resolved'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (petition_id) REFERENCES petitions(id) ON DELETE CASCADE,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_petition_id (petition_id),
    INDEX idx_created_at (created_at)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    petition_id INT,
    message LONGTEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (petition_id) REFERENCES petitions(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
);

-- Create default admin user (email: admin@grievance.com, password: Admin@123)
INSERT IGNORE INTO users (name, email, phone, password_hash, role, is_active) VALUES
('Administrator', 'admin@grievance.com', '9999999999', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5YmMxSUmmqFty', 'admin', TRUE);

-- Verify tables created
SELECT 'Database schema created successfully' AS status;
