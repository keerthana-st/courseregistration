# Student Course Registration System

A beginner-friendly full-stack web application that lets students register an
account, log in, browse available courses, register for courses, and manage
their own registrations.

Built with **HTML, CSS, Bootstrap 5, vanilla JavaScript (Fetch API), Node.js,
Express.js, and MySQL**. This project intentionally avoids advanced topics
(JWT, OAuth, Docker, React/Vue/Angular, TypeScript, etc.) so it's easy to
follow for someone learning full-stack development for the first time.

---

## Folder Structure

```
StudentCourseRegistration/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── common.js
│   │   ├── register.js
│   │   ├── login.js
│   │   ├── dashboard.js
│   │   ├── profile.js
│   │   ├── courses.js
│   │   └── mycourses.js
│   └── images/
├── views/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── profile.html
│   ├── courses.html
│   └── mycourses.html
├── routes/
│   ├── auth.js
│   ├── student.js
│   └── course.js
├── middleware/
│   └── checkAuth.js
├── database/
│   ├── db.js
│   └── schema.sql
├── server.js
├── package.json
├── .env.example
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MySQL](https://dev.mysql.com/downloads/) (v5.7 or higher)

---

## Installation & Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the MySQL database

Open MySQL (e.g. via the MySQL command line or a tool like MySQL Workbench /
phpMyAdmin) and run the provided SQL script:

```bash
mysql -u root -p < database/schema.sql
```

This creates the `student_course_db` database along with the `students`,
`courses`, and `registrations` tables, and inserts the six sample courses
(Java, Python, Web Development, MySQL, MongoDB, AWS).

### 3. Configure environment variables

Copy `.env.example` to `.env` and update the values to match your local
MySQL setup:

```bash
cp .env.example .env
```

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_course_db
PORT=3000
SESSION_SECRET=student-course-secret-key
```

### 4. Start the server

```bash
npm start
```

Or, for automatic restarts while developing:

```bash
npm run dev
```

### 5. Open the app

Visit **http://localhost:3000** in your browser.

---

## How It Works

1. **Register** a new student account from the home page.
2. **Login** with your email and password — this starts a simple
   session (no JWT, no OAuth).
3. View your **Dashboard**, which shows your student info and quick links.
4. Browse **Available Courses** and click "Register" to enroll.
5. View and manage your enrollments on the **My Courses** page
   (you can delete a registration with a confirmation prompt).
6. Update your name, phone number, or password on the **Profile** page
   (email cannot be changed).

---

## API Endpoints

| Method | Endpoint                  | Description                              | Auth Required |
|--------|----------------------------|-------------------------------------------|----------------|
| POST   | `/register`               | Create a new student account              | No |
| POST   | `/login`                  | Log in and start a session                | No |
| POST   | `/logout`                 | Destroy the current session               | No |
| GET    | `/api/profile`            | Get the logged-in student's profile       | Yes |
| PUT    | `/api/profile`            | Update name / phone / password            | Yes |
| GET    | `/api/courses`            | List all available courses                | No |
| POST   | `/api/register-course`    | Register for a course                     | Yes |
| GET    | `/api/my-courses`         | List the student's registered courses     | Yes |
| DELETE | `/api/delete-course/:id`  | Delete a course registration               | Yes |

---

## Notes for Learners

- Passwords are hashed with `bcryptjs` before being stored — never store
  plain-text passwords, even in a learning project.
- All SQL queries use parameterized placeholders (`?`) via `mysql2` to
  prevent SQL injection.
- Login state is kept using `express-session` (a cookie + server-side
  session), which is simpler to understand than JWT for beginners.
- Every route file and JS file includes comments explaining what each
  section does — read through them to understand the full request/response
  flow from the browser to the database and back.

---

## License

This project is provided for educational purposes under the MIT License.
