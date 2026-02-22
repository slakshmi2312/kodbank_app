require('dotenv').config();
const mysql = require('mysql2/promise');

// Use Aiven "Service URI" in .env as MYSQL_URI, or set separate vars (MYSQL_HOST, MYSQL_USER, etc.)
const connectionUri = (process.env.MYSQL_URI || process.env.DATABASE_URL || '').trim();
const useUri = connectionUri.length > 0;
const sslRejectUnauthorized = process.env.MYSQL_SSL_REJECT_UNAUTHORIZED !== '0';

function createPoolFromUri(uri) {
  // Parse mysql://user:password@host:port/database (password may contain : and @, so split on last @)
  if (!uri.startsWith('mysql://')) {
    throw new Error('MYSQL_URI must start with mysql://');
  }
  const afterProtocol = uri.slice('mysql://'.length);
  const lastAt = afterProtocol.lastIndexOf('@');
  if (lastAt === -1) {
    throw new Error('Invalid MYSQL_URI: missing @. Use mysql://USER:PASSWORD@HOST:PORT/DATABASE');
  }
  const authPart = afterProtocol.slice(0, lastAt);
  const hostDbPart = afterProtocol.slice(lastAt + 1);
  const slashIdx = hostDbPart.indexOf('/');
  const hostPort = slashIdx === -1 ? hostDbPart : hostDbPart.slice(0, slashIdx);
  const database = slashIdx === -1 ? 'defaultdb' : hostDbPart.slice(slashIdx + 1).replace(/\?.*$/, '') || 'defaultdb';
  const firstColon = authPart.indexOf(':');
  const user = firstColon === -1 ? decodeURIComponent(authPart) : decodeURIComponent(authPart.slice(0, firstColon));
  const password = firstColon === -1 ? '' : decodeURIComponent(authPart.slice(firstColon + 1));
  const colonIdx = hostPort.lastIndexOf(':');
  const host = colonIdx === -1 ? hostPort : hostPort.slice(0, colonIdx);
  const port = colonIdx === -1 ? 3306 : parseInt(hostPort.slice(colonIdx + 1), 10) || 3306;

  return mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    ssl: sslRejectUnauthorized ? { rejectUnauthorized: true } : { rejectUnauthorized: false },
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

let pool;
try {
  pool = useUri
    ? createPoolFromUri(connectionUri)
    : mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT || 3306,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        database: process.env.MYSQL_DATABASE,
        ssl: process.env.MYSQL_SSL === '0' ? undefined : (sslRejectUnauthorized ? { rejectUnauthorized: true } : { rejectUnauthorized: false }),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
} catch (err) {
  console.error('Database config error:', err.message);
  throw err;
}

async function initDb() {
  if (!useUri && !process.env.MYSQL_HOST) {
    throw new Error(
      'Database not configured. Add MYSQL_URI (your Aiven MySQL Service URI) to the .env file.'
    );
  }
  const conn = await pool.getConnection();
  try {
    await conn.query(`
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
    `);
    await conn.query(`
      CREATE TABLE IF NOT EXISTS UserToken (
        id INT AUTO_INCREMENT PRIMARY KEY,
        token VARCHAR(512) NOT NULL UNIQUE,
        uname VARCHAR(255) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_usertoken_uname (uname),
        FOREIGN KEY (uname) REFERENCES KodUser(uname) ON DELETE CASCADE
      );
    `);
  } finally {
    conn.release();
  }
}

// Run init on load (call initDb before starting server)
module.exports = { pool, initDb };
