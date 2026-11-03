// ============================================================
// public/js/common.js
// Shared helper functions used across logged-in pages
// (dashboard, profile, courses, my-courses)
// ============================================================

// Shows a Bootstrap alert message inside the #alertBox element
function showAlert(message, type = 'danger') {
    const alertBox = document.getElementById('alertBox');
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.classList.remove('d-none');

    // Automatically hide success messages after a few seconds
    if (type === 'success') {
        setTimeout(() => alertBox.classList.add('d-none'), 3000);
    }
}

// Wire up the logout button (present on every logged-in page)
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await fetch('/logout', { method: 'POST' });
            } catch (error) {
                console.error('Logout error:', error);
            } finally {
                window.location.href = 'login.html';
            }
        });
    }
});
