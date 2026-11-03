// ============================================================
// public/js/mycourses.js
// Loads the student's registered courses and handles deletion
// ============================================================

document.addEventListener('DOMContentLoaded', loadMyCourses);

async function loadMyCourses() {
    const tbody = document.getElementById('myCoursesBody');

    try {
        const response = await fetch('/api/my-courses');
        const data = await response.json();

        if (!data.success) {
            window.location.href = 'login.html';
            return;
        }

        if (data.registrations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-muted">You have not registered for any courses yet.</td></tr>';
            return;
        }

        tbody.innerHTML = data.registrations.map(reg => `
            <tr>
                <td>${escapeHtml(reg.course_name)}</td>
                <td>${escapeHtml(reg.description)}</td>
                <td>${formatDate(reg.registration_date)}</td>
                <td><span class="badge bg-success">Registered</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${reg.registration_id}">
                        <i class="bi bi-trash"></i> Delete Registration
                    </button>
                </td>
            </tr>
        `).join('');

        // Attach click handlers to all "Delete" buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteRegistration(btn.dataset.id));
        });

    } catch (error) {
        console.error('Load my courses error:', error);
        tbody.innerHTML = '<tr><td colspan="5" class="text-danger">Could not load your courses.</td></tr>';
    }
}

async function deleteRegistration(registrationId) {
    // Ask for confirmation before deleting
    const confirmed = confirm('Are you sure you want to delete this course registration?');
    if (!confirmed) return;

    try {
        const response = await fetch(`/api/delete-course/${registrationId}`, { method: 'DELETE' });
        const data = await response.json();

        if (data.success) {
            showAlert(data.message, 'success');
            loadMyCourses(); // refresh the table
        } else {
            showAlert(data.message);
        }
    } catch (error) {
        console.error('Delete registration error:', error);
        showAlert('Could not connect to the server. Please try again later.');
    }
}

// Format a MySQL date string (YYYY-MM-DD) into a more readable form
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
