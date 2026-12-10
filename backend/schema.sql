CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    mark1 INT,
    mark2 INT,
    mark3 INT,
    days_present INT,
    address VARCHAR(255),
    total INT,
    average DECIMAL(5,2),
    cgpa DECIMAL(5,2),
    attendance DECIMAL(5,2)
);
