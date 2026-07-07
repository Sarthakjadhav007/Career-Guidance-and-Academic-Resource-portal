CREATE DATABASE IF NOT EXISTS career_portal;

USE career_portal;

CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    mobile_number VARCHAR(15),
    age INT,
    password VARCHAR(255),
    role ENUM('student', 'counselor', 'admin') DEFAULT 'student',
    coins INT DEFAULT 0,
    upload_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS question_papers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    branch VARCHAR(50),
    year INT,
    semester INT,
    academic_year VARCHAR(10),
    subject VARCHAR(100),
    file_url VARCHAR(255),
    uploader_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (uploader_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS counseling_requests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    student_type ENUM('10th', '12th'),
    status VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS assessment_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    student_type ENUM('10th', '12th'),
    scores JSON,
    suggested_career VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
