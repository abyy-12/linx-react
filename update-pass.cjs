const pool = require('./server/db');
const hash = '$2b$10$hPiPmsD51gsgnGSMlHLgfu.XjhPMJjXY1XUQCh/XpvEWDYJ94h93y';
pool.query('UPDATE admin_users SET password = $1 WHERE username = $2', [hash, 'admin'])
  .then(() => {
    console.log('Database updated successfully with new password hash');
    process.exit(0);
  })
  .catch(console.error);
