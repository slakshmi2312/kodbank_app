const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// Standard HMAC-SHA256 key (32+ bytes for HS256). Set JWT_SECRET in production.
const JWT_SECRET = process.env.JWT_SECRET || crypto.createHash('sha256').update('kodbank-default-secret').digest('hex');
const COOKIE_NAME = 'kodbank_token';
const TOKEN_EXPIRY = '24h';

function generateToken(uname, role) {
  return jwt.sign(
    { sub: uname, role },
    JWT_SECRET,
    { algorithm: 'HS256', expiresIn: TOKEN_EXPIRY }
  );
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
}

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000, // 24h
    path: '/',
  };
}

module.exports = {
  JWT_SECRET,
  COOKIE_NAME,
  generateToken,
  verifyToken,
  getCookieOptions,
};
