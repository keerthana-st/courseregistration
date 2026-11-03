// ============================================================
// routes/auth.js
// Handles student Registration, Login, and Logout
// ============================================================

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database/db');

// ------------------------------------------------------------
// POST /register
// Creates a new student account
// ------------------------------------------------------------
router.post('/register', async (req, res) => {
    try {
        const { name, email, phone, password, confirmPassword } = req.body;

        // ---------- Server-side validation ----------
        if (!name || !email || !phone || !password || !confirmPassword) {
            return res.status(400).json({ success: false, message: 'All fields are required.' });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            return res.status(400).json({ success: false, message: 'Phone number must contain exactly 10 digits.' });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ success: false, message: 'Password and Confirm Password do not match.' });
        }

        // ---------- Check for duplicate email ----------
        const [existing] = await db.query('SELECT id FROM students WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(409).json({ success: false, message: 'This email is already registered. Please login instead.' });
        }

        // ---------- Hash the password before saving ----------
        const hashedPassword = await bcrypt.hash(password, 10);

        // ---------- Insert new student into the database ----------
        await db.query(
            'INSERT INTO students (name, email, phone, password) VALUES (?, ?, ?, ?)',
            [name, email, phone, hashedPassword]
        );

        return res.status(201).json({ success: true, message: 'Registration successful! You can now login.' });

    } catch (error) {
        console.error('Register error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server. Please try again later.' });
    }
});

// ------------------------------------------------------------
// POST /login
// Verifies student credentials and starts a session
// ------------------------------------------------------------
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required.' });
        }

        // ---------- Find the student by email ----------
        const [rows] = await db.query('SELECT * FROM students WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid Email or Password' });
        }

        const student = rows[0];

        // ---------- Compare the entered password with the hashed password ----------
        const passwordMatches = await bcrypt.compare(password, student.password);
        if (!passwordMatches) {
            return res.status(401).json({ success: false, message: 'Invalid Email or Password' });
        }

        // ---------- Save student info in the session ----------
        req.session.studentId = student.id;
        req.session.studentName = student.name;

        return res.status(200).json({ success: true, message: 'Login successful!', redirect: '/dashboard.html' });

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server. Please try again later.' });
    }
});

// ------------------------------------------------------------
// POST /logout
// Destroys the current session
// ------------------------------------------------------------
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Could not log out. Please try again.' });
        }
        return res.status(200).json({ success: true, message: 'Logged out successfully.' });
    });
});

module.exports = router;
