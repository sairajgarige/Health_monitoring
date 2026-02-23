-- database.sql
-- SQL script to create the health_monitoring database and health_data table

CREATE DATABASE IF NOT EXISTS health_monitoring;

USE health_monitoring;

CREATE TABLE IF NOT EXISTS health_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    heart_rate FLOAT NOT NULL,
    temperature FLOAT NOT NULL,
    spo2 FLOAT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert some sample data for testing
-- INSERT INTO health_data (heart_rate, temperature, spo2) VALUES (72.5, 36.8, 98.2);
-- INSERT INTO health_data (heart_rate, temperature, spo2) VALUES (75.0, 37.0, 97.5);