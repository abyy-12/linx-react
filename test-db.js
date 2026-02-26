// Quick test script to verify Supabase database connection
// Usage: node test-db.js "your-connection-string-here"

const { Pool } = require('pg');

const connectionString = process.argv[2];

if (!connectionString) {
    console.log('❌ Please provide your Supabase connection string:');
    console.log('   node test-db.js "postgresql://postgres.xxxxx:PASSWORD@aws-0-region.pooler.supabase.com:6543/postgres"');
    process.exit(1);
}

console.log('🔄 Connecting to Supabase...\n');

const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false }
});

async function testConnection() {
    try {
        // Test 1: Basic connection
        const timeResult = await pool.query('SELECT NOW()');
        console.log('✅ Connection successful! Server time:', timeResult.rows[0].now);

        // Test 2: Check if tables exist
        const tablesResult = await pool.query(`
            SELECT table_name FROM information_schema.tables 
            WHERE table_schema = 'public' 
            ORDER BY table_name
        `);

        const tables = tablesResult.rows.map(r => r.table_name);
        console.log('\n📋 Tables found:', tables.length ? tables.join(', ') : 'NONE');

        if (tables.length === 0) {
            console.log('\n⚠️  No tables found! You need to run the SQL setup script in Supabase SQL Editor.');
            console.log('   Go to Supabase → SQL Editor → New Query → Paste the SQL from database_setup_pg.sql → Run');
        } else {
            // Test 3: Check row counts
            const expectedTables = ['admin_users', 'quote_requests', 'career_applications', 'contact_messages', 'working_hours', 'site_settings'];
            console.log('\n📊 Table row counts:');
            for (const table of expectedTables) {
                if (tables.includes(table)) {
                    const countResult = await pool.query(`SELECT COUNT(*) FROM ${table}`);
                    console.log(`   ${table}: ${countResult.rows[0].count} rows`);
                } else {
                    console.log(`   ${table}: ❌ TABLE MISSING`);
                }
            }
            console.log('\n🎉 Database is ready!');
        }

    } catch (err) {
        console.error('❌ Connection failed:', err.message);
        if (err.message.includes('password')) {
            console.log('\n💡 Tip: Make sure you replaced [YOUR-PASSWORD] with your actual database password in the connection string.');
        }
    } finally {
        await pool.end();
    }
}

testConnection();
