// ============================================================
// routes/student.js
// Handles fetching and updating the logged-in student's profile
// ============================================================

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database/db');
const checkAuth = require('../middleware/checkAuth');

// ------------------------------------------------------------
// GET /api/profile
// Returns the logged-in student's details
// ------------------------------------------------------------
router.get('/profile', checkAuth, async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT id, name, email, phone FROM students WHERE id = ?',
            [req.session.studentId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found.' });
        }

        return res.status(200).json({ success: true, student: rows[0] });

    } catch (error) {
        console.error('Get profile error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

// ------------------------------------------------------------
// PUT /api/profile
// Updates the logged-in student's name, phone, and/or password
// Email is intentionally NOT editable
// ------------------------------------------------------------
router.put('/profile', checkAuth, async (req, res) => {
    try {
        const { name, phone, password } = req.body;

        if (!name || !phone) {
            return res.status(400).json({ success: false, message: 'Name and phone number are required.' });
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            return res.status(400).json({ success: false, message: 'Phone number must contain exactly 10 digits.' });
        }

        // If a new password was provided, validate and hash it
        if (password && password.trim() !== '') {
            if (password.length < 6) {
                return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            await db.query(
                'UPDATE students SET name = ?, phone = ?, password = ? WHERE id = ?',
                [name, phone, hashedPassword, req.session.studentId]
            );
        } else {
            // Update without changing the password
            await db.query(
                'UPDATE students SET name = ?, phone = ? WHERE id = ?',
                [name, phone, req.session.studentId]
            );
        }

        // Keep the session name in sync with the updated name
        req.session.studentName = name;

        return res.status(200).json({ success: true, message: 'Profile updated successfully.' });

    } catch (error) {
        console.error('Update profile error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

module.exports = router;
