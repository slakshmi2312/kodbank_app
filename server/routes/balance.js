const express = require('express');
const { pool } = require('../db');
const { verifyToken, COOKIE_NAME } = require('../auth');

const router = express.Router();

router.get('/balance', async (req, res) => {
  if (!pool) {
    return res.status(500).json({ success: false, message: 'Database not initialized' });
  }
  try {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const decoded = verifyToken(token);
    const uname = decoded.sub;

    const [rows] = await pool.query(
      'SELECT balance FROM KodUser WHERE uname = ?',
      [uname]
    );
    const row = rows[0];

    if (!row) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      balance: Number(row.balance),
    });
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      });
    }
    console.error('Balance error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch balance' });
  }
});

module.exports = router;
