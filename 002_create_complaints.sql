CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,

    complaint_no VARCHAR(30),

    citizen_id INT,

    title VARCHAR(255),

    description TEXT,

    status VARCHAR(50),

    created_at TIMESTAMP
    DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (citizen_id)
    REFERENCES users(id)
);