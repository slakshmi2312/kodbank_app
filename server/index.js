const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const { initDb } = require('./db');
const authRoutes = require('./routes/auth');
const balanceRoutes = require('./routes/balance');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api', balanceRoutes);

// Ensure all API errors return JSON (so client can show the real message)
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const msg = err.sqlMessage || err.message || err.code || String(err);
  console.error('API error:', msg, err);
  res.status(500).json({ success: false, message: `Error: ${msg}` });
});

app.get('/api/health', async (req, res) => {
  try {
    const { pool } = require('./db');
    await pool.query('SELECT 1');
    res.json({ ok: true, message: 'Database connected' });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message || String(err) });
  }
});

app.get('/api/tables', async (req, res) => {
  try {
    const { pool } = require('./db');
    const [rows] = await pool.query('SHOW TABLES');
    const tableKey = Object.keys(rows[0] || {})[0] || 'Tables_in_xxx';
    const tables = rows.map((r) => r[tableKey]);
    res.json({ ok: true, database: process.env.MYSQL_DATABASE || 'defaultdb', tables });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message || String(err) });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

function start() {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kodbank server running on http://localhost:${PORT}`);
    initDb()
      .then(() => console.log('Database ready.'))
      .catch((err) => {
        console.error('Database init failed (API will return 500 until DB is fixed):', err.message);
      });
  });
}

start();
