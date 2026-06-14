CREATE DATABASE IF NOT EXISTS mcms_db;

USE mcms_db;

-- USERS

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    mobile VARCHAR(15) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    role ENUM(
        'Citizen',
        'Staff',
        'Officer',
        'MLA'
    ) DEFAULT 'Citizen',

    address TEXT,

    status VARCHAR(20)
    DEFAULT 'Active',

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);

-- OFFICERS

CREATE TABLE officers (
    id INT AUTO_INCREMENT PRIMARY KEY,

    officer_code VARCHAR(30) UNIQUE,

    name VARCHAR(100),

    department VARCHAR(100),

    designation VARCHAR(100),

    mobile VARCHAR(15),

    email VARCHAR(100),

    performance_score DECIMAL(5,2)
    DEFAULT 0,

    status VARCHAR(20)
    DEFAULT 'Active',

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- COMPLAINTS

CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,

    complaint_no VARCHAR(30) UNIQUE,

    citizen_id INT,

    assigned_officer INT,

    title VARCHAR(255),

    description TEXT,

    category VARCHAR(100),

    location TEXT,

    status ENUM(
        'Pending',
        'Verified',
        'Assigned',
        'In Progress',
        'Resolved',
        'Closed',
        'Rejected'
    ) DEFAULT 'Pending',

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (citizen_id)
    REFERENCES users(id),

    FOREIGN KEY (assigned_officer)
    REFERENCES officers(id)
);

-- PROJECTS

CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,

    project_code VARCHAR(30) UNIQUE,

    project_name VARCHAR(255),

    description TEXT,

    location TEXT,

    budget DECIMAL(15,2),

    progress INT DEFAULT 0,

    start_date DATE,

    end_date DATE,

    status ENUM(
        'Planned',
        'Approved',
        'Ongoing',
        'Completed'
    ) DEFAULT 'Planned',

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP
);

-- FUNDS

CREATE TABLE funds (
    id INT AUTO_INCREMENT PRIMARY KEY,

    fund_name VARCHAR(255),

    project_id INT,

    allocated_amount DECIMAL(15,2),

    utilized_amount DECIMAL(15,2)
    DEFAULT 0,

    balance_amount DECIMAL(15,2)
    DEFAULT 0,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (project_id)
    REFERENCES projects(id)
);

-- NOTIFICATIONS

CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    title VARCHAR(255),

    message TEXT,

    type VARCHAR(50),

    is_read BOOLEAN
    DEFAULT FALSE,

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
);