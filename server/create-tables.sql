-- Run this in MySQL Workbench after connecting to your Aiven database.
-- 1. Select your database (e.g. defaultdb) in the schema panel or run: USE defaultdb;
-- 2. Paste this entire script and click Execute (lightning icon).

USE defaultdb;

CREATE TABLE IF NOT EXISTS KodUser (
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

CREATE TABLE IF NOT EXISTS UserToken (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(512) NOT NULL UNIQUE,
  uname VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_usertoken_uname (uname),
  FOREIGN KEY (uname) REFERENCES KodUser(uname) ON DELETE CASCADE
);
