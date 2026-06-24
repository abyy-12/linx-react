const { Pool } = require('pg');

// Use DATABASE_URL for production (Vercel), fallback to local config for development
const pool = process.env.DATABASE_URL
  ? new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  })
  : new Pool({
    host: '127.0.0.1',
    port: 5433,
    user: 'postgres',
    password: 'passkey12',
    database: 'linx_admin',
  });

// Test connection on startup
pool.query('SELECT NOW()')
  .then(() => console.log('✅ PostgreSQL connected successfully'))
  .catch(err => console.error('❌ PostgreSQL connection error:', err.message));

module.exports = pool;

