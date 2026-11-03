// ============================================================
// public/js/courses.js
// Loads available courses and handles course registration
// ============================================================

document.addEventListener('DOMContentLoaded', loadCourses);

async function loadCourses() {
    const container = document.getElementById('coursesContainer');

    try {
        const response = await fetch('/api/courses');
        const data = await response.json();

        if (!data.success || data.courses.length === 0) {
            container.innerHTML = '<p class="text-muted">No courses available right now.</p>';
            return;
        }

        // Build a Bootstrap card for each course
        container.innerHTML = data.courses.map(course => `
            <div class="col-md-4">
                <div class="card p-4">
                    <h5 class="card-title"><i class="bi bi-book"></i> ${escapeHtml(course.course_name)}</h5>
                    <p class="card-text">${escapeHtml(course.description)}</p>
                    <button class="btn btn-primary register-btn" data-id="${course.id}">Register</button>
                </div>
            </div>
        `).join('');

        // Attach click handlers to all "Register" buttons
        document.querySelectorAll('.register-btn').forEach(btn => {
            btn.addEventListener('click', () => registerForCourse(btn.dataset.id, btn));
        });

    } catch (error) {
        console.error('Load courses error:', error);
        container.innerHTML = '<p class="text-danger">Could not load courses. Please try again later.</p>';
    }
}

async function registerForCourse(courseId, btn) {
    try {
        const response = await fetch('/api/register-course', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ courseId })
        });

        const data = await response.json();

        if (data.success) {
            showAlert(data.message, 'success');
            btn.textContent = 'Registered';
            btn.disabled = true;
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');
        } else {
            showAlert(data.message);
        }
    } catch (error) {
        console.error('Register course error:', error);
        showAlert('Could not connect to the server. Please try again later.');
    }
}

// Simple helper to prevent HTML injection when inserting text from the database
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
