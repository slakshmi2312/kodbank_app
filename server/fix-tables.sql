-- Fix "Unknown column 'uname' in 'field list'"
-- Run this in MySQL Workbench (connected to your Aiven defaultdb).
-- This drops and recreates the tables with the correct columns the app expects.

USE defaultdb;

-- Drop in order (UserToken references KodUser)
DROP TABLE IF EXISTS UserToken;
DROP TABLE IF EXISTS KodUser;

-- Recreate with correct schema (must include 'uname')
CREATE TABLE KodUser (
  uid VARCHAR(255) PRIMARY KEY,
  uname VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'customer',
  balance DECIMAL(15,2) NOT NULL DEFAULT 100000,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_uname (uname)
);

CREATE TABLE UserToken (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(512) NOT NULL UNIQUE,
  uname VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_usertoken_uname (uname),
  FOREIGN KEY (uname) REFERENCES KodUser(uname) ON DELETE CASCADE
);
