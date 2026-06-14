CREATE TABLE funds (
    id INT AUTO_INCREMENT PRIMARY KEY,

    fund_name VARCHAR(255),

    project_id INT,

    allocated_amount DECIMAL(15,2),

    utilized_amount DECIMAL(15,2),

    balance_amount DECIMAL(15,2),

    FOREIGN KEY (project_id)
    REFERENCES projects(id)
);