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

// GET /admin/
router.get('/', (req, res) => {
    res.redirect('/admin/dashboard');
});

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

// ==========================================
// EQUIPMENT MANAGEMENT
// ==========================================

// Multer config for equipment image uploads
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const equipUploadDir = path.join(__dirname, '..', '..', 'public', 'uploads', 'equipment');
if (!fs.existsSync(equipUploadDir)) {
    fs.mkdirSync(equipUploadDir, { recursive: true });
}

const equipStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, equipUploadDir),
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '_' + file.originalname.replace(/\s+/g, '-');
        cb(null, uniqueName);
    }
});

const equipUpload = multer({
    storage: equipStorage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Only image files (JPG, PNG, WebP, GIF, SVG) are allowed'));
        }
    }
});

// GET /admin/equipment
router.get('/equipment', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const equipment = await pool.query('SELECT * FROM equipment ORDER BY sort_order ASC, id ASC');
        
        // Category counts
        const catCounts = {};
        let activeCount = 0;
        equipment.rows.forEach(e => {
            catCounts[e.category] = (catCounts[e.category] || 0) + 1;
            if (e.is_active) activeCount++;
        });

        res.render('equipment', {
            ...counts,
            equipment: equipment.rows,
            totalEquipment: equipment.rows.length,
            activeCount,
            catCounts,
            success: req.query.success ? decodeURIComponent(req.query.success) : null,
            error: req.query.error ? decodeURIComponent(req.query.error) : null,
            activePage: 'equipment'
        });
    } catch (err) {
        console.error('Equipment page error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/equipment/add
router.post('/equipment/add', requireAuth, equipUpload.single('image'), async (req, res) => {
    try {
        const { name, category, brand, description, specs_json, price, sort_order } = req.body;

        if (!name || !category) {
            return res.redirect('/admin/equipment?error=' + encodeURIComponent('Name and Category are required.'));
        }

        let imagePath = '';
        if (req.file) {
            imagePath = 'uploads/equipment/' + req.file.filename;
        }

        // Parse specs JSON
        let specs = {};
        if (specs_json) {
            try { specs = JSON.parse(specs_json); } catch (e) { specs = {}; }
        }

        const maxOrder = await pool.query('SELECT COALESCE(MAX(sort_order), 0) + 1 as next_order FROM equipment');
        const order = sort_order ? parseInt(sort_order) : maxOrder.rows[0].next_order;

        await pool.query(
            `INSERT INTO equipment (name, category, brand, description, specs, image, price, sort_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [name, category, brand || 'Various', description || '', specs, imagePath, parseFloat(price) || 0, order]
        );

        res.redirect('/admin/equipment?success=' + encodeURIComponent('Equipment added successfully!'));
    } catch (err) {
        console.error('Add equipment error:', err);
        res.redirect('/admin/equipment?error=' + encodeURIComponent('Failed to add equipment.'));
    }
});

// POST /admin/equipment/update
router.post('/equipment/update', requireAuth, equipUpload.single('image'), async (req, res) => {
    try {
        const { id, name, category, brand, description, specs_json, price, sort_order } = req.body;

        if (!id || !name || !category) {
            return res.redirect('/admin/equipment?error=' + encodeURIComponent('Missing required fields.'));
        }

        let specs = {};
        if (specs_json) {
            try { specs = JSON.parse(specs_json); } catch (e) { specs = {}; }
        }

        if (req.file) {
            const imagePath = 'uploads/equipment/' + req.file.filename;
            await pool.query(
                `UPDATE equipment SET name=$1, category=$2, brand=$3, description=$4, specs=$5, image=$6, price=$7, sort_order=$8, updated_at=NOW()
                 WHERE id=$9`,
                [name, category, brand || 'Various', description || '', specs, imagePath, parseFloat(price) || 0, parseInt(sort_order) || 0, id]
            );
        } else {
            await pool.query(
                `UPDATE equipment SET name=$1, category=$2, brand=$3, description=$4, specs=$5, price=$6, sort_order=$7, updated_at=NOW()
                 WHERE id=$8`,
                [name, category, brand || 'Various', description || '', specs, parseFloat(price) || 0, parseInt(sort_order) || 0, id]
            );
        }

        res.redirect('/admin/equipment?success=' + encodeURIComponent('Equipment updated successfully!'));
    } catch (err) {
        console.error('Update equipment error:', err);
        res.redirect('/admin/equipment?error=' + encodeURIComponent('Failed to update equipment.'));
    }
});

// POST /admin/equipment/delete
router.post('/equipment/delete', requireAuth, async (req, res) => {
    try {
        const { id } = req.body;
        await pool.query('DELETE FROM equipment WHERE id = $1', [id]);
        res.redirect('/admin/equipment?success=' + encodeURIComponent('Equipment deleted successfully!'));
    } catch (err) {
        console.error('Delete equipment error:', err);
        res.redirect('/admin/equipment?error=' + encodeURIComponent('Failed to delete equipment.'));
    }
});

// POST /admin/equipment/toggle
router.post('/equipment/toggle', requireAuth, async (req, res) => {
    try {
        const { id } = req.body;
        await pool.query('UPDATE equipment SET is_active = NOT is_active, updated_at = NOW() WHERE id = $1', [id]);
        res.redirect('/admin/equipment?success=' + encodeURIComponent('Equipment status toggled!'));
    } catch (err) {
        console.error('Toggle equipment error:', err);
        res.redirect('/admin/equipment?error=' + encodeURIComponent('Failed to toggle equipment.'));
    }
});

// ==========================================
// CAREER OPENINGS MANAGEMENT
// ==========================================

// GET /admin/career-openings
router.get('/career-openings', requireAuth, async (req, res) => {
    try {
        const counts = await getBadgeCounts();
        const openings = await pool.query('SELECT * FROM career_openings ORDER BY sort_order ASC, id ASC');

        let activeCount = 0;
        openings.rows.forEach(o => { if (o.is_active) activeCount++; });

        res.render('career-openings', {
            ...counts,
            openings: openings.rows,
            totalOpenings: openings.rows.length,
            activeCount,
            success: req.query.success ? decodeURIComponent(req.query.success) : null,
            error: req.query.error ? decodeURIComponent(req.query.error) : null,
            activePage: 'career-openings'
        });
    } catch (err) {
        console.error('Career openings page error:', err);
        res.status(500).send('Server error');
    }
});

// POST /admin/career-openings/add
router.post('/career-openings/add', requireAuth, async (req, res) => {
    try {
        const { title, job_type, description, requirements_json, location, department, sort_order } = req.body;
        if (!title) {
            return res.redirect('/admin/career-openings?error=' + encodeURIComponent('Job title is required.'));
        }
        let requirements = [];
        if (requirements_json) {
            try { requirements = JSON.parse(requirements_json); } catch (e) { requirements = []; }
        }
        const maxOrder = await pool.query('SELECT COALESCE(MAX(sort_order), 0) + 1 as next_order FROM career_openings');
        const order = sort_order ? parseInt(sort_order) : maxOrder.rows[0].next_order;

        await pool.query(
            `INSERT INTO career_openings (title, job_type, description, requirements, location, department, sort_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [title, job_type || 'Full-time', description || '', JSON.stringify(requirements), location || 'Abu Dhabi, UAE', department || '', order]
        );
        res.redirect('/admin/career-openings?success=' + encodeURIComponent('Career opening added!'));
    } catch (err) {
        console.error('Add career opening error:', err);
        res.redirect('/admin/career-openings?error=' + encodeURIComponent('Failed to add career opening.'));
    }
});

// POST /admin/career-openings/update
router.post('/career-openings/update', requireAuth, async (req, res) => {
    try {
        const { id, title, job_type, description, requirements_json, location, department, sort_order } = req.body;
        if (!id || !title) {
            return res.redirect('/admin/career-openings?error=' + encodeURIComponent('Missing required fields.'));
        }
        let requirements = [];
        if (requirements_json) {
            try { requirements = JSON.parse(requirements_json); } catch (e) { requirements = []; }
        }
        await pool.query(
            `UPDATE career_openings SET title=$1, job_type=$2, description=$3, requirements=$4, location=$5, department=$6, sort_order=$7, updated_at=NOW()
             WHERE id=$8`,
            [title, job_type || 'Full-time', description || '', JSON.stringify(requirements), location || 'Abu Dhabi, UAE', department || '', parseInt(sort_order) || 0, id]
        );
        res.redirect('/admin/career-openings?success=' + encodeURIComponent('Career opening updated!'));
    } catch (err) {
        console.error('Update career opening error:', err);
        res.redirect('/admin/career-openings?error=' + encodeURIComponent('Failed to update career opening.'));
    }
});

// POST /admin/career-openings/delete
router.post('/career-openings/delete', requireAuth, async (req, res) => {
    try {
        const { id } = req.body;
        await pool.query('DELETE FROM career_openings WHERE id = $1', [id]);
        res.redirect('/admin/career-openings?success=' + encodeURIComponent('Career opening deleted!'));
    } catch (err) {
        console.error('Delete career opening error:', err);
        res.redirect('/admin/career-openings?error=' + encodeURIComponent('Failed to delete career opening.'));
    }
});

// POST /admin/career-openings/toggle
router.post('/career-openings/toggle', requireAuth, async (req, res) => {
    try {
        const { id } = req.body;
        await pool.query('UPDATE career_openings SET is_active = NOT is_active, updated_at = NOW() WHERE id = $1', [id]);
        res.redirect('/admin/career-openings?success=' + encodeURIComponent('Career opening status toggled!'));
    } catch (err) {
        console.error('Toggle career opening error:', err);
        res.redirect('/admin/career-openings?error=' + encodeURIComponent('Failed to toggle career opening.'));
    }
});

module.exports = router;
