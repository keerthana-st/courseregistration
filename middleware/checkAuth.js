// ============================================================
// middleware/checkAuth.js
// Simple session-based authentication middleware.
// Blocks access to protected API routes if the student
// is not logged in.
// ============================================================

function checkAuth(req, res, next) {
    if (req.session && req.session.studentId) {
        // Student is logged in, continue to the next handler
        return next();
    }
    // Not logged in
    return res.status(401).json({ success: false, message: 'Please login to continue.' });
}

module.exports = checkAuth;
