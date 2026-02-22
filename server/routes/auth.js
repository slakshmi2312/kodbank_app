const express = require('express');
const bcrypt = require('bcryptjs');
const { pool } = require('../db');
const {
  generateToken,
  COOKIE_NAME,
  getCookieOptions,
} = require('../auth');

const router = express.Router();

// Register: uid, uname, password, email, phone, role (customer only)
router.post('/register', async (req, res) => {
  if (!pool) {
    return res.status(500).json({ success: false, message: 'Database not initialized' });
  }
  try {
    const { uid, uname, password, email, phone, role = 'customer' } = req.body || {};

    if (!uid || !uname || !password || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: uid, uname, password, email, phone',
      });
    }

    if (role !== 'customer') {
      return res.status(400).json({
        success: false,
        message: 'Only customer role is allowed',
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const balance = 100000;

    await pool.query(
      `INSERT INTO KodUser (uid, uname, password, email, phone, role, balance)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [uid, uname, hashedPassword, email, phone, role, balance]
    );

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please login.',
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'User already exists (uid or uname must be unique)',
      });
    }
    const detail = err.sqlMessage || err.message || err.code || (err && String(err)) || 'Unknown error';
    console.error('\n>>> REGISTER ERROR (check this in the server terminal):', detail);
    if (err.code) console.error('    code:', err.code);
    if (err.errno) console.error('    errno:', err.errno);
    res.status(500).json({
      success: false,
      message: `Registration failed: ${detail}`,
    });
  }
});

// Login: validate uname/password, issue JWT, store in UserToken, set cookie
router.post('/login', async (req, res) => {
  if (!pool) {
    return res.status(500).json({ success: false, message: 'Database not initialized' });
  }
  try {
    const { uname, password } = req.body || {};
    if (!uname || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password required',
      });
    }

    const [rows] = await pool.query(
      'SELECT uname, password, role FROM KodUser WHERE uname = ?',
      [uname]
    );
    const row = rows[0];

    if (!row) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    const valid = bcrypt.compareSync(password, row.password);
    if (!valid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    const token = generateToken(row.uname, row.role);

    await pool.query(
      'INSERT INTO UserToken (token, uname) VALUES (?, ?)',
      [token, row.uname]
    );

    res.cookie(COOKIE_NAME, token, getCookieOptions());
    res.status(200).json({
      success: true,
      message: 'Login successful',
    });
  } catch (err) {
    const detail = err.sqlMessage || err.message || err.code || (err && String(err)) || 'Unknown error';
    console.error('\n>>> LOGIN ERROR (check this in the server terminal):', detail);
    if (err.code) console.error('    code:', err.code);
    res.status(500).json({
      success: false,
      message: `Login failed: ${detail}`,
    });
  }
});

module.exports = router;
