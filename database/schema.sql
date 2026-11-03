-- ============================================================
-- Student Course Registration System
-- Database Creation Script with Sample Data
-- ============================================================

-- Create the database
CREATE DATABASE IF NOT EXISTS student_course_db;
USE student_course_db;

-- ------------------------------------------------------------
-- Table: students
-- Stores registered student accounts
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Table: courses
-- Stores the list of available courses
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL
);

-- ------------------------------------------------------------
-- Table: registrations
-- Stores which student registered for which course
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    registration_date DATE NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (student_id, course_id) -- prevents duplicate registration
);

-- ------------------------------------------------------------
-- Sample Data: Courses
-- ------------------------------------------------------------
INSERT INTO courses (course_name, description) VALUES
('Java Programming', 'Learn core Java concepts including OOP, collections, and exception handling.'),
('Python Programming', 'Build a strong foundation in Python syntax, data structures, and scripting.'),
('Web Development', 'Learn HTML, CSS, JavaScript, and how to build modern responsive websites.'),
('MySQL Database', 'Understand relational databases, SQL queries, joins, and database design.'),
('MongoDB Basics', 'Get introduced to NoSQL concepts and document-based databases using MongoDB.'),
('AWS Cloud Basics', 'Learn the fundamentals of cloud computing using Amazon Web Services.');

-- ------------------------------------------------------------
-- Sample Data: Students (optional, for testing)
-- Note: passwords below are plain text only for learning purposes.
-- The actual application hashes passwords with bcrypt before storing.
-- ------------------------------------------------------------
-- INSERT INTO students (name, email, phone, password) VALUES
-- ('Test Student', 'test@example.com', '9876543210', '$2b$10$examplehashvalue');
