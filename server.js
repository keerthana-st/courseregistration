// ============================================================
// server.js
// Main entry point of the application.
// Sets up Express, middleware, sessions, and routes.
// ============================================================

require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');

const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/student');
const courseRoutes = require('./routes/course');

const app = express();
const PORT = process.env.PORT || 3000;

// ------------------------------------------------------------
// Middleware
// ------------------------------------------------------------

// Parse incoming JSON request bodies
app.use(express.json());

// Parse incoming URL-encoded form data (not strictly required since
// we use Fetch + JSON, but useful for beginners experimenting with forms)
app.use(express.urlencoded({ extended: true }));

// Set up session-based login (simple, no JWT)
app.use(session({
    secret: process.env.SESSION_SECRET || 'student-course-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 2 // session lasts 2 hours
    }
}));

// Serve static frontend files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'views')));

// ------------------------------------------------------------
// Routes
// ------------------------------------------------------------

// Authentication routes -> /register, /login, /logout
app.use('/', authRoutes);

// Student profile routes -> /api/profile
app.use('/api', studentRoutes);

// Course routes -> /api/courses, /api/register-course, etc.
app.use('/api', courseRoutes);

// ------------------------------------------------------------
// Page Routes (serve the HTML pages)
// ------------------------------------------------------------
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// ------------------------------------------------------------
// 404 handler for unknown API routes
// ------------------------------------------------------------
app.use('/api', (req, res) => {
    res.status(404).json({ success: false, message: 'API route not found.' });
});

// ------------------------------------------------------------
// General error handler (catches unexpected errors)
// ------------------------------------------------------------
app.use((err, req, res, next) => {
    console.error('Unexpected error:', err);
    res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ------------------------------------------------------------
// Start the server
// ------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
