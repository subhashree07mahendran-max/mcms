CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,

    project_code VARCHAR(30),

    project_name VARCHAR(255),

    description TEXT,

    budget DECIMAL(15,2),

    progress INT,

    status VARCHAR(50)
);