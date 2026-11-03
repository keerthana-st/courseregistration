// ============================================================
// public/js/register.js
// Handles client-side validation and submission for the
// Student Registration form
// ============================================================

function showAlert(message, type = 'danger') {
    const alertBox = document.getElementById('alertBox');
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.classList.remove('d-none');
}

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // ---------- Read values from the form ----------
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // ---------- Client-side validation ----------
    if (!name || !email || !phone || !password || !confirmPassword) {
        showAlert('Please fill in all fields.');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Please enter a valid email address.');
        return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        showAlert('Phone number must contain exactly 10 digits.');
        return;
    }

    if (password.length < 6) {
        showAlert('Password must be at least 6 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('Password and Confirm Password do not match.');
        return;
    }

    // ---------- Send data to the server using Fetch API ----------
    try {
        const response = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, password, confirmPassword })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(data.message, 'success');
            document.getElementById('registerForm').reset();
            // Redirect to login page after a short delay
            setTimeout(() => { window.location.href = 'login.html'; }, 1500);
        } else {
            showAlert(data.message);
        }
    } catch (error) {
        console.error('Registration error:', error);
        showAlert('Could not connect to the server. Please try again later.');
    }
});
