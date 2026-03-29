CREATE DATABASE IF NOT EXISTS marmuf;
USE marmuf;

CREATE TABLE IF NOT EXISTS leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    budget VARCHAR(100),
    business_type ENUM('construction', 'interior', 'software', 'marketing') NOT NULL,
    extra_data JSON,
    status ENUM('New', 'Contacted', 'Converted', 'Rejected') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
