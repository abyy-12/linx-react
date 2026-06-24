const path = require('path');

// Fix paths for Vercel's serverless environment
// In Vercel, __dirname is the api/ folder, so we need to go up one level
process.env.SERVER_DIR = path.join(__dirname, '..', 'server');
process.env.PUBLIC_DIR = path.join(__dirname, '..', 'public');

const app = require('../server/server');

module.exports = app;
