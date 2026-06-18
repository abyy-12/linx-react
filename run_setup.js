const fs = require('fs');
const path = require('path');
const pool = require('./server/db');

async function setup() {
    try {
        const sql = fs.readFileSync(path.join(__dirname, 'setup_careers.sql'), 'utf8');
        await pool.query(sql);
        console.log('✅ Career openings table created and seeded!');
        const result = await pool.query('SELECT COUNT(*) FROM career_openings');
        console.log(`📊 Total career openings: ${result.rows[0].count}`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err.message);
        process.exit(1);
    }
}
setup();
