const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const pool = require('../db');

// --- Helper: get sidebar badge counts ---
async function getBadgeCounts() {
    const [quotes, carts, careers, contacts] = await Promise.all([
        pool.query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service != 'Cart Rental Inquiry'"),
        pool.query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service = 'Cart Rental Inquiry'"),
        pool.query("SELECT COUNT(*) FROM career_applications WHERE status = 'new'"),
        pool.query("SELECT COUNT(*) FROM contact_messages WHERE status = 'new'"),
    ]);
    return {
        quote_count: parseInt(quotes.rows[0].count),
        cart_count: parseInt(carts.rows[0].count),
        career_count: parseInt(careers.rows[0].count),
        contact_count: parseInt(contacts.rows[0].count),
    };
}

// --- Auth middleware ---
function requireAuth(req, res, next) {
    // Temporary bypass for development (matches PHP config)
    return next();
    // if (req.session && req.session.admin_id) return next();
    // res.redirect('/admin/login');
}

// ==========================================
// GET /admin/login
// ==========================================
router.get('/login', (req, res) => {
    if (req.session && req.session.admin_id) {
        return res.redirect('/admin/dashboard');
    }
    res.render('login', { error: '' });
});

// POST /admin/login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.render('login', { error: 'Please enter both username and password' });
    }
    try {
        const result = await pool.query('SELECT * FROM admin_users WHERE username = $1', [username]);
        if (result.rows.length === 0) {
            return res.render('login', { error: 'Invalid username' });
        }
        const admin = result.rows[0];
        const valid = await bcrypt.compare(password, admin.password);
        if (!valid) {
            return res.render('login', { error: 'Invalid password' });
        }
        req.session.admin_id = admin.id;
        req.session.admin_username = admin.username;
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error('Login error:', err);
        res.render('login', { error: 'An error occurred. Please try again.' });
    }
});

// GET /admin/logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login');
});

// ==========================================
// GET /admin/dashboard
// ==========================================
router.get('/dashboard', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();

        // Get total counts for stats
        const [totalQuotes, totalCareers, totalContacts] = await Promise.all([
            pool.query("SELECT COUNT(*) FROM quote_requests WHERE service != 'Cart Rental Inquiry'"),
            pool.query("SELECT COUNT(*) FROM career_applications"),
            pool.query("SELECT COUNT(*) FROM contact_messages"),
        ]);

        // Get recent submissions
        const [recentQuotes, recentCareers, recentContacts] = await Promise.all([
            pool.query("SELECT * FROM quote_requests WHERE service != 'Cart Rental Inquiry' ORDER BY created_at DESC LIMIT 5"),
            pool.query("SELECT * FROM career_applications ORDER BY created_at DESC LIMIT 5"),
            pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5"),
        ]);

        res.render('dashboard', {
            ...counts,
            total_quotes: parseInt(totalQuotes.rows[0].count),
            total_careers: parseInt(totalCareers.rows[0].count),
            total_contacts: parseInt(totalContacts.rows[0].count),
            recent_quotes: recentQuotes.rows,
            recent_careers: recentCareers.rows,
            recent_contacts: recentContacts.rows,
            activePage: 'dashboard'
        });
    } catch (err) {
        console.error('Dashboard error:', err);
        res.status(500).send('Server error');
    }
});

// ==========================================
// GET /admin/quotes
// ==========================================
router.get('/quotes', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const isCart = req.query.type === 'cart';

        let quotes;
        if (isCart) {
            quotes = await pool.query("SELECT * FROM quote_requests WHERE service = 'Cart Rental Inquiry' ORDER BY created_at DESC");
        } else {
            quotes = await pool.query("SELECT * FROM quote_requests WHERE service != 'Cart Rental Inquiry' ORDER BY created_at DESC");
        }

        res.render('quotes', {
            ...counts,
            quotes: quotes.rows,
            is_cart: isCart,
            activePage: isCart ? 'cart' : 'quotes'
        });
    } catch (err) {
        console.error('Quotes error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/quotes/update-status
router.post('/quotes/update-status', requireAuth, async (req, res) => {
    try {
        const { id, status } = req.body;
        await pool.query('UPDATE quote_requests SET status = $1 WHERE id = $2', [status, id]);
        res.redirect(req.headers.referer || '/admin/quotes');
    } catch (err) {
        console.error('Status update error:', err);
        res.status(500).send('Server error');
    }
});

// ==========================================
// GET /admin/careers
// ==========================================
router.get('/careers', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const applications = await pool.query('SELECT * FROM career_applications ORDER BY created_at DESC');

        res.render('careers', {
            ...counts,
            applications: applications.rows,
            activePage: 'careers'
        });
    } catch (err) {
        console.error('Careers error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/careers/update-status
router.post('/careers/update-status', requireAuth, async (req, res) => {
    try {
        const { id, status } = req.body;
        await pool.query('UPDATE career_applications SET status = $1 WHERE id = $2', [status, id]);
        res.redirect(req.headers.referer || '/admin/careers');
    } catch (err) {
        console.error('Status update error:', err);
        res.status(500).send('Server error');
    }
});

// ==========================================
// GET /admin/contacts
// ==========================================
router.get('/contacts', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const messages = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');

        res.render('contacts', {
            ...counts,
            messages: messages.rows,
            activePage: 'contacts'
        });
    } catch (err) {
        console.error('Contacts error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/contacts/update-status
router.post('/contacts/update-status', requireAuth, async (req, res) => {
    try {
        const { id, status } = req.body;
        await pool.query('UPDATE contact_messages SET status = $1 WHERE id = $2', [status, id]);
        res.redirect(req.headers.referer || '/admin/contacts');
    } catch (err) {
        console.error('Status update error:', err);
        res.status(500).send('Server error');
    }
});

// ==========================================
// GET /admin/working-hours
// ==========================================
router.get('/working-hours', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const hours = await pool.query('SELECT * FROM working_hours ORDER BY id');
        const displayResult = await pool.query("SELECT setting_value FROM site_settings WHERE setting_key = 'working_hours_display'");
        const displayHours = displayResult.rows[0] ? displayResult.rows[0].setting_value : '';

        res.render('working-hours', {
            ...counts,
            hours: hours.rows,
            display_hours: displayHours,
            success: req.query.success === '1' ? 'Working hours updated successfully!' : null,
            activePage: 'working-hours'
        });
    } catch (err) {
        console.error('Working hours error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/working-hours
router.post('/working-hours', requireAuth, async (req, res) => {
    try {
        const { hours } = req.body;
        if (hours) {
            for (const [id, data] of Object.entries(hours)) {
                const isClosed = data.is_closed ? true : false;
                await pool.query(
                    'UPDATE working_hours SET open_time = $1, close_time = $2, is_closed = $3 WHERE id = $4',
                    [data.open_time, data.close_time, isClosed, id]
                );
            }
        }
        res.redirect('/admin/working-hours?success=1');
    } catch (err) {
        console.error('Working hours update error:', err);
        res.status(500).send('Server error');
    }
});

// ==========================================
// GET /admin/settings
// ==========================================
router.get('/settings', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const result = await pool.query('SELECT * FROM site_settings');
        const settings = {};
        result.rows.forEach(row => {
            settings[row.setting_key] = row.setting_value;
        });

        res.render('settings', {
            ...counts,
            settings,
            settingsRows: result.rows,
            success: req.query.success === '1' ? 'Settings updated successfully!' : null,
            activePage: 'settings'
        });
    } catch (err) {
        console.error('Settings error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/settings
router.post('/settings', requireAuth, async (req, res) => {
    try {
        const { settings } = req.body;
        if (settings) {
            for (const [key, value] of Object.entries(settings)) {
                await pool.query('UPDATE site_settings SET setting_value = $1 WHERE setting_key = $2', [value, key]);
            }
        }
        res.redirect('/admin/settings?success=1');
    } catch (err) {
        console.error('Settings update error:', err);
        res.status(500).send('Server error');
    }
});

module.exports = router;
