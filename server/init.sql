-- 1. Create the Database
CREATE DATABASE IF NOT EXISTS avivo_user_db;
USE avivo_user_db;

-- 2. Create the Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255),
    role VARCHAR(100),
    country VARCHAR(100)
);

-- 3. Seed with initial data (Matches DummyJSON format)
INSERT INTO users (name, company_name, role, country) 
VALUES
('Terry Medhurst', 'Deckow-Crist', 'Multi-layered client-server neural-net', 'United States'),
('Sheldon Quigley', 'Stiedemann Group', 'Configurable coherent workforce', 'United States'),
('Terrill Hills', 'Panicucci-Waters', 'Progressive uniform throughput', 'United States');