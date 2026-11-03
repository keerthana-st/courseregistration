// ============================================================
// routes/course.js
// Handles listing courses, registering for a course,
// viewing "My Courses", and deleting a registration
// ============================================================

const express = require('express');
const router = express.Router();
const db = require('../database/db');
const checkAuth = require('../middleware/checkAuth');

// ------------------------------------------------------------
// GET /api/courses
// Returns the full list of available courses
// ------------------------------------------------------------
router.get('/courses', async (req, res) => {
    try {
        const [courses] = await db.query('SELECT * FROM courses ORDER BY id');
        return res.status(200).json({ success: true, courses });
    } catch (error) {
        console.error('Get courses error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

// ------------------------------------------------------------
// POST /api/register-course
// Registers the logged-in student for a course
// Body: { courseId }
// ------------------------------------------------------------
router.post('/register-course', checkAuth, async (req, res) => {
    try {
        const { courseId } = req.body;
        const studentId = req.session.studentId;

        if (!courseId) {
            return res.status(400).json({ success: false, message: 'Course ID is required.' });
        }

        // Check the course actually exists
        const [courseRows] = await db.query('SELECT id FROM courses WHERE id = ?', [courseId]);
        if (courseRows.length === 0) {
            return res.status(404).json({ success: false, message: 'Course not found.' });
        }

        // Check for duplicate registration
        const [existing] = await db.query(
            'SELECT id FROM registrations WHERE student_id = ? AND course_id = ?',
            [studentId, courseId]
        );
        if (existing.length > 0) {
            return res.status(409).json({ success: false, message: 'You are already registered for this course.' });
        }

        // Insert the registration with today's date
        await db.query(
            'INSERT INTO registrations (student_id, course_id, registration_date) VALUES (?, ?, CURDATE())',
            [studentId, courseId]
        );

        return res.status(201).json({ success: true, message: 'Successfully registered for the course!' });

    } catch (error) {
        console.error('Register course error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

// ------------------------------------------------------------
// GET /api/my-courses
// Returns all courses the logged-in student has registered for
// ------------------------------------------------------------
router.get('/my-courses', checkAuth, async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT r.id AS registration_id, c.course_name, c.description, r.registration_date
             FROM registrations r
             JOIN courses c ON r.course_id = c.id
             WHERE r.student_id = ?
             ORDER BY r.registration_date DESC`,
            [req.session.studentId]
        );

        return res.status(200).json({ success: true, registrations: rows });

    } catch (error) {
        console.error('Get my-courses error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

// ------------------------------------------------------------
// DELETE /api/delete-course/:id
// Deletes a registration (id = registration id, NOT course id)
// ------------------------------------------------------------
router.delete('/delete-course/:id', checkAuth, async (req, res) => {
    try {
        const registrationId = req.params.id;

        // Make sure the registration belongs to the logged-in student
        const [rows] = await db.query(
            'SELECT id FROM registrations WHERE id = ? AND student_id = ?',
            [registrationId, req.session.studentId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Registration not found.' });
        }

        await db.query('DELETE FROM registrations WHERE id = ?', [registrationId]);

        return res.status(200).json({ success: true, message: 'Course registration removed successfully.' });

    } catch (error) {
        console.error('Delete registration error:', error);
        return res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
    }
});

module.exports = router;
