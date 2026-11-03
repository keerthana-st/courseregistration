// ============================================================
// public/js/profile.js
// Loads the student's profile and handles updates
// ============================================================

document.addEventListener('DOMContentLoaded', loadProfile);

async function loadProfile() {
    try {
        const response = await fetch('/api/profile');
        const data = await response.json();

        if (!data.success) {
            window.location.href = 'login.html';
            return;
        }

        const student = data.student;
        document.getElementById('name').value = student.name;
        document.getElementById('email').value = student.email;
        document.getElementById('phone').value = student.phone;

    } catch (error) {
        console.error('Profile load error:', error);
        showAlert('Could not load your profile.');
    }
}

document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;

    // ---------- Client-side validation ----------
    if (!name || !phone) {
        showAlert('Name and phone number cannot be empty.');
        return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        showAlert('Phone number must contain exactly 10 digits.');
        return;
    }

    if (password && password.length < 6) {
        showAlert('New password must be at least 6 characters long.');
        return;
    }

    // ---------- Send update request ----------
    try {
        const response = await fetch('/api/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone, password })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(data.message, 'success');
            document.getElementById('password').value = '';
        } else {
            showAlert(data.message);
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showAlert('Could not connect to the server. Please try again later.');
    }
});
