// ============================================================
// public/js/login.js
// Handles client-side validation and submission for the
// Student Login form
// ============================================================

function showAlert(message, type = 'danger') {
    const alertBox = document.getElementById('alertBox');
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.classList.remove('d-none');
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // ---------- Client-side validation ----------
    if (!email || !password) {
        showAlert('Please enter both email and password.');
        return;
    }

    // ---------- Send login request ----------
    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(data.message, 'success');
            setTimeout(() => { window.location.href = data.redirect || 'dashboard.html'; }, 800);
        } else {
            showAlert(data.message);
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Could not connect to the server. Please try again later.');
    }
});
