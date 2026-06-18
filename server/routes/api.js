const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pool = require('../db');

// --- Multer config for resume uploads ---
const uploadDir = process.env.VERCEL
    ? '/tmp/uploads/resumes'
    : path.join(__dirname, '..', '..', 'public', 'uploads', 'resumes');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '_' + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowed = ['.pdf', '.doc', '.docx'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Only PDF, DOC, and DOCX files are allowed'));
        }
    }
});

// Multer middleware for parsing multipart forms WITHOUT file uploads
const parseForm = multer().none();

// --- Helper: sanitize input ---
function sanitize(str) {
    if (!str) return '';
    return String(str).trim().replace(/[<>]/g, '');
}

// ==========================================
// POST /api/contact  (replaces submit_contact.php)
// ==========================================
router.post('/contact', parseForm, async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        console.log('[Contact API] Received body:', req.body);

        if (!name || !email || !message) {
            return res.json({ success: false, message: 'Please fill in all required fields.' });
        }

        const sql = `INSERT INTO contact_messages (name, email, phone, message, ip_address)
                 VALUES ($1, $2, $3, $4, $5)`;

        await pool.query(sql, [
            sanitize(name),
            sanitize(email),
            sanitize(phone),
            sanitize(message),
            req.ip || ''
        ]);

        console.log('[Contact API] ✅ Saved successfully');
        res.json({ success: true, message: 'Thank you for contacting us! We will get back to you soon.' });
    } catch (err) {
        console.error('Contact submission error:', err);
        res.json({ success: false, message: 'Database error: ' + err.message });
    }
});

// ==========================================
// POST /api/quote  (replaces submit_quote.php)
// Handles both regular quote requests AND cart rental inquiries
// ==========================================
router.post('/quote', parseForm, async (req, res) => {
    try {
        const { name, email, phone, service, message, equipment_list, start_date, end_date } = req.body;

        console.log('[Quote API] Received body:', req.body);

        if (!name || !email || !phone) {
            return res.json({ success: false, message: 'Please fill in all required fields.' });
        }

        // Build the full message including equipment details for cart inquiries
        let fullMessage = sanitize(message || '');
        if (equipment_list) {
            fullMessage += '\n\n--- Equipment List ---\n' + sanitize(equipment_list);
        }
        if (start_date) {
            fullMessage += '\nStart Date: ' + sanitize(start_date);
        }
        if (end_date) {
            fullMessage += '\nEnd Date: ' + sanitize(end_date);
        }

        // Insert into quote_requests table using only existing columns:
        // name, email, phone, service, message, ip_address
        const sql = `INSERT INTO quote_requests (name, email, phone, service, message, ip_address)
                 VALUES ($1, $2, $3, $4, $5, $6)`;

        await pool.query(sql, [
            sanitize(name),
            sanitize(email),
            sanitize(phone),
            sanitize(service || 'General Inquiry'),
            fullMessage,
            req.ip || ''
        ]);

        console.log('[Quote API] ✅ Saved successfully');
        res.json({ success: true, message: 'Quote request submitted successfully!' });
    } catch (err) {
        console.error('Quote submission error:', err);
        res.json({ success: false, message: 'Database error: ' + err.message });
    }
});

// ==========================================
// POST /api/career  (replaces admin/submit_career.php)
// Accepts both multipart/form-data and application/json
// ==========================================
router.post('/career', (req, res, next) => {
    // Try multer for multipart forms; if content-type is JSON, skip multer
    const ct = req.headers['content-type'] || '';
    if (ct.includes('multipart/form-data')) {
        parseForm(req, res, next);
    } else {
        next();
    }
}, async (req, res) => {
    try {
        const body = req.body || {};
        const { full_name, name, email, phone, position, interest, experience, cover_letter } = body;
        const applicantName = sanitize(full_name || name || '');

        console.log('[Career API] Received body:', body);

        if (!applicantName || !email) {
            return res.json({ success: false, message: 'Please fill in all required fields (Name and Email are required).' });
        }

        let resumePath = '';
        if (req.file) {
            resumePath = 'uploads/resumes/' + req.file.filename;
        }

        // Use COALESCE-style defaults to avoid NOT NULL violations
        const safePosition = sanitize(position || 'Not specified');
        const safeDepartment = sanitize(interest || '');
        const safeExperience = sanitize(experience || 'Not specified');
        const safeCoverLetter = sanitize(cover_letter || '');
        const safePhone = sanitize(phone || '');
        const safeEmail = sanitize(email);

        const sql = `INSERT INTO career_applications (full_name, email, phone, position, department, experience, cover_letter, resume_path, ip_address)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`;

        await pool.query(sql, [
            applicantName,
            safeEmail,
            safePhone,
            safePosition,
            safeDepartment,
            safeExperience,
            safeCoverLetter,
            resumePath,
            req.ip || ''
        ]);

        console.log('[Career API] ✅ Saved successfully');
        res.json({ success: true, message: 'Application submitted successfully!' });
    } catch (err) {
        console.error('Career submission error:', err);
        res.status(500).json({ success: false, message: 'Server error: ' + err.message });
    }
});

// ==========================================
// GET /api/equipment  (public — used by main website)
// ==========================================
router.get('/equipment', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, category, brand, description, specs, image, price FROM equipment WHERE is_active = true ORDER BY sort_order ASC, id ASC'
        );
        res.json({ success: true, equipment: result.rows });
    } catch (err) {
        console.error('Equipment fetch error:', err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ==========================================
// GET /api/career-openings  (public — used by main website)
// ==========================================
router.get('/career-openings', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, title, job_type, description, requirements, location, department FROM career_openings WHERE is_active = true ORDER BY sort_order ASC, id ASC'
        );
        res.json({ success: true, openings: result.rows });
    } catch (err) {
        console.error('Career openings fetch error:', err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
