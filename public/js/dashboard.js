// ============================================================
// public/js/dashboard.js
// Loads and displays the logged-in student's information
// on the Dashboard page
// ============================================================

document.addEventListener('DOMContentLoaded', loadDashboard);

async function loadDashboard() {
    try {
        const response = await fetch('/api/profile');
        const data = await response.json();

        if (!data.success) {
            // Not logged in -> send back to login page
            window.location.href = 'login.html';
            return;
        }

        const student = data.student;

        document.getElementById('welcomeMsg').textContent = `Welcome, ${student.name}`;
        document.getElementById('infoId').textContent = student.id;
        document.getElementById('infoName').textContent = student.name;
        document.getElementById('infoEmail').textContent = student.email;
        document.getElementById('infoPhone').textContent = student.phone;

    } catch (error) {
        console.error('Dashboard load error:', error);
        showAlert('Could not load your dashboard. Please try logging in again.');
    }
}
