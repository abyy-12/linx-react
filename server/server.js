const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'linx-admin-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: process.env.VERCEL ? true : false
  }
}));

// --- View engine (EJS for admin panel) ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Static files ---
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- API routes ---
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// --- Admin routes ---
const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);

// --- Root route handler ---
app.get('/', (req, res) => {
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    return res.redirect('http://localhost:5173');
  }
  res.json({ status: 'LINX Backend API Server Running', admin: '/admin/dashboard' });
});

// --- Start server (only when running locally, not on Vercel) ---
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`
  ╔═════════════════════════════════════════════════════╗
  ║        LINX Equipment Rental Server                 ║
  ║                                                     ║
  ║  🌐 Frontend App:  http://localhost:5173            ║
  ║  ⚙️  Backend API:   http://localhost:${PORT}/api        ║
  ║  🔧 Admin Panel:   http://localhost:${PORT}/admin/dashboard║
  ║                                                     ║
  ║  Press Ctrl+C to stop                               ║
  ╚═════════════════════════════════════════════════════╝
  `);
  });
}

// Export for Vercel serverless
module.exports = app;

setInterval(() => {}, 1000000);
