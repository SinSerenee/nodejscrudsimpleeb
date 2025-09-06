CREATE DATABASE IF NOT EXISTS testdb;
USE testdb;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT
);

INSERT INTO users (name, email, age) VALUES
('Budi', 'budi@example.com', 25),
('Sinta', 'sinta@example.com', 30);
