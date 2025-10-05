-- ========================================
-- LUCT Lecturer Reporting System Database
-- ========================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS Ratings;
DROP TABLE IF EXISTS PRL_Feedback;
DROP TABLE IF EXISTS Lecturer_Reports;
DROP TABLE IF EXISTS Classes;
DROP TABLE IF EXISTS Courses;
DROP TABLE IF EXISTS Lecturers;
DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Faculty;

-- ========================================
-- Table: Faculty
-- ========================================
CREATE TABLE Faculty (
    faculty_id INT AUTO_INCREMENT PRIMARY KEY,
    faculty_name VARCHAR(100) NOT NULL
);

-- ========================================
-- Table: Students
-- ========================================
CREATE TABLE Students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    class_id INT,
    FOREIGN KEY (class_id) REFERENCES Classes(class_id) ON DELETE SET NULL
);

-- ========================================
-- Table: Lecturers
-- ========================================
CREATE TABLE Lecturers (
    lecturer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    faculty_id INT,
    FOREIGN KEY (faculty_id) REFERENCES Faculty(faculty_id) ON DELETE SET NULL
);

-- ========================================
-- Table: Courses
-- ========================================
CREATE TABLE Courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    faculty_id INT,
    FOREIGN KEY (faculty_id) REFERENCES Faculty(faculty_id) ON DELETE SET NULL
);

-- ========================================
-- Table: Classes
-- ========================================
CREATE TABLE Classes (
    class_id INT AUTO_INCREMENT PRIMARY KEY,
    class_name VARCHAR(50) NOT NULL,
    course_id INT,
    lecturer_id INT,
    FOREIGN KEY (course_id) REFERENCES Courses(course_id) ON DELETE SET NULL,
    FOREIGN KEY (lecturer_id) REFERENCES Lecturers(lecturer_id) ON DELETE SET NULL
);


CREATE TABLE Lecturer_Reports (
    report_id INT AUTO_INCREMENT PRIMARY KEY,
    lecturer_id INT,
    class_id INT,
    date_of_lecture DATE NOT NULL,
    week_of_reporting INT NOT NULL,
    topic_taught TEXT NOT NULL,
    learning_outcomes TEXT,
    recommendations TEXT,
    actual_students_present INT,
    total_registered_students INT,
    venue VARCHAR(100),
    scheduled_time TIME,
    FOREIGN KEY (lecturer_id) REFERENCES Lecturers(lecturer_id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES Classes(class_id) ON DELETE CASCADE
);


CREATE TABLE PRL_Feedback (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    report_id INT,
    prl_name VARCHAR(100),
    feedback_text TEXT,
    FOREIGN KEY (report_id) REFERENCES Lecturer_Reports(report_id) ON DELETE CASCADE
);


CREATE TABLE Ratings (
    rating_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    target_type ENUM('student','lecturer','class') NOT NULL,
    target_id INT NOT NULL,
    rating_value INT CHECK(rating_value BETWEEN 1 AND 5)
);



INSERT INTO Courses (course_name, course_code, faculty_id) VALUES
('Diploma in Information Technology','DIT101',1),
('Diploma in Business Information Technology','DBIT101',1),
('BSc in Business Information Technology','BScBIT101',1);

-- Done
