// ============================================================
// database/db.js
// Sets up and exports the MySQL connection pool.
// A connection pool is used instead of a single connection so
// multiple requests can be handled efficiently at the same time.
// ============================================================

const mysql = require('mysql2');

// Create a connection pool using environment variables (with safe defaults)
// so beginners can just edit the .env file instead of this code.
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'student_course_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Use the promise-based wrapper so we can use async/await
// instead of callback functions. This is easier for beginners to read.
const db = pool.promise();

// Quick test to confirm the database connection works when the server starts
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Failed to connect to MySQL database:', err.message);
        console.error('   Please check your .env file and make sure MySQL is running.');
    } else {
        console.log('✅ Connected to MySQL database successfully!');
        connection.release(); // return the connection back to the pool
    }
});

module.exports = db;
