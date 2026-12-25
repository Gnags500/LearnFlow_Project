# Authentication & Course Management Platform

A backend system for managing educational platforms with multi-user support, course management, and assignment workflows.

## Overview

This project implements a full-featured learning management system with support for student and instructor workflows. Built with **Node.js, Express.js, and PostgreSQL**, it demonstrates practical backend architecture including database design, session management, file uploads, and role-based access control.

## Quick Start

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- npm

### Installation

```bash
# Clone and install
git clone <repository>
cd authentication-platform
npm install

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Initialize database
createdb authentication_db
psql -U postgres -d authentication_db < schema\ \(1\).sql
psql -U postgres -d authentication_db < functions.sql
psql -U postgres -d authentication_db < procedures.sql
psql -U postgres -d authentication_db < triggers.sql
psql -U postgres -d authentication_db < insertion.sql

# Create uploads directory
mkdir uploads

# Start server
npm start
```

The application runs on `http://localhost:3000`

## Features

- **User Authentication**: Email/password login with session management
- **Multi-Role System**: Separate workflows for students and instructors
- **Course Management**: Create, organize, and manage courses by field
- **Assignment Workflow**: Instructors assign work, students submit with file uploads
- **Grading System**: Instructors evaluate and provide feedback on submissions
- **Analytics**: Course performance, enrollment, and revenue metrics
- **Ratings**: Rate courses, instructors, and peers

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | Latest LTS |
| **Framework** | Express.js | ^4.18.2 |
| **Database** | PostgreSQL | 12+ |
| **Sessions** | express-session | ^1.18.0 |
| **File Upload** | multer | ^1.4.5 |
| **Templates** | EJS | ^3.1.9 |

## Project Structure

```
learnflow/
│
├── 📄 server.js                    # Main Express application entry point
├── 📄 db.js                        # PostgreSQL connection pool
├── 📄 authentication.js            # User login/registration logic
├── 📄 isLoggedIn.js               # Route protection middleware
├── 📄 utility-file.js             # Helper functions (ID generators)
├── 📄 profileUpdateRouter.js       # User profile update routes
│
├── 📦 package.json                # Dependencies & project metadata
├── 📦 package-lock.json           # Dependency lock file
│
├── 📝 .gitignore                  # Git ignore rules
├── 📝 .env.example                # Environment variables template
├── 📝 README.md                   # Project documentation
│
├── 🗄️ SQL Database Files
│   ├── schema (1).sql             # Table definitions & constraints
│   ├── function.sql               # Stored functions (analytics)
│   ├── procedures.sql             # Stored procedures
│   ├── triggers.sql               # Database triggers (validation)
│   └── Insertion.sql              # Seed/sample data
│
├── 📂 views/                      # EJS Server-rendered templates (25+ files)
│   ├── homepage.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── logout.ejs
│   ├── invalidLogin.ejs
│   ├── invalidRegister.ejs
│   ├── studentProfile.ejs
│   ├── instructorProfile.ejs
│   ├── assignmentsForStudents.ejs
│   ├── assignmentsForInstructors.ejs
│   ├── evaluateAssignment.ejs
│   ├── addAssignment.ejs
│   ├── submitAssignment.ejs
│   ├── courseDetails.ejs
│   ├── courseAssignments.ejs
│   ├── fields.ejs
│   ├── fieldCourses.ejs
│   ├── searchCourses.ejs
│   ├── chapter.ejs
│   ├── topratedCourses.ejs
│   ├── topratedFields.ejs
│   ├── topratedInstructors.ejs
│   ├── topRatedStudents.ejs
│   ├── statistics.ejs
│   ├── topCoursesByRevenue.ejs
│   ├── topCoursesByStudentNumbers.ejs
│   ├── topCoursesByStudentPerformance.ejs
│   ├── premiumInstructorCourse.ejs
│   ├── premiumStudentCourse.ejs
│   ├── payment.ejs
│   └── add/
│
├── 📂 public/                     # Static assets (served to browser)
│   ├── 🖼️ images/                # Category & UI icons
│   │   ├── development.jpg
│   │   ├── design.jpg
│   │   ├── IT.jpg
│   │   ├── business.jpg
│   │   ├── personal.jpg
│   │   └── ... (more UI assets)
│   │
│   └── 🎨 bgImage/               # Background & profile images
│       ├── homepage.avif
│       ├── homepage2.avif
│       ├── homepage3.avif
│       ├── loginpage.avif
│       ├── mainpage/
│       ├── insprofile.jpg
│       ├── stdprofile.jpg
│       ├── profile.jpg
│       └── ... (more backgrounds)
│
└── 📂 node_modules/               # Dependencies (gitignored)```

## API Routes

### Authentication
- `POST /users/register` - Create account
- `POST /users/login` - Authenticate user
- `GET /users/logout` - Logout

### Courses
- `GET /fields` - List course categories
- `GET /courses` - List all courses
- `GET /courses/:id` - Course details

### Assignments (Role-Based)
- `GET /assignmentsForStudents` - My assignments
- `GET /assignmentsForInstructors` - Manage assignments
- `POST /assignments/:id/submit` - Submit assignment
- `POST /assignments/:id/grade` - Grade submission

### Analytics
- `GET /statistics` - Platform metrics
- `GET /revenue` - Revenue reports
- `GET /topRatedCourses` - Top courses by rating

## Database Schema

Core tables:
- **Users** - User accounts (Email, Password, Name, Role)
- **Courses** - Course information (Title, Description, Fee, Instructor)
- **Fields** - Course categories
- **Assignments** - Course assignments with deadlines
- **Submissions** - Student work submissions with grades
- **Ratings** - Ratings for courses, instructors, students
- **Payments** - Payment transaction records

See `schema.sql` for complete schema with relationships.

## Advanced Database Features

### Triggers - Business Logic Enforcement
Implements database-level constraints for data integrity:
- **Duplicate Enrollment Prevention** - Prevents students from enrolling twice in same course
- **Unique Assignment Submission** - Ensures one submission per student per assignment
- **Student-Only Ratings** - Only verified students can rate courses
- **Enrollment Limits** - Maximum 5 courses per student, 8 courses per instructor

### Stored Functions - Analytics Queries
Pre-computed analytical operations:
- `get_top_rated_courses()` - Top 10 courses by average rating
- `get_top_rated_instructors()` - Top 10 instructors by student ratings
- `get_top_rated_fields()` - Top 10 course categories
- `GetTopStudentsInCourse()` - Student rankings by grade in specific course

### Stored Procedures
Complex multi-step database operations for enrollment, grading, and payment workflows.

## Configuration

Environment variables (.env):
```env
PORT=3000
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=authentication_db
SESSION_SECRET=your_secret_key
NODE_ENV=development
```

See `.env.example` for all available options.

### Maintenance commands

- `npm run migrate-passwords` - run once after importing an older database; replaces plain-text passwords with bcrypt hashes
- `npm run reset-password -- user@example.com` - gives one user a new random password

## Development

### Adding Features
1. Create new routes in `server.js` or separate route module
2. Add templates in `views/` directory
3. Update database schema in SQL files
4. Add utility functions to `utility-file.js`

### Running Tests
```bash
npm test
```

## Version Control

**Committed:**
- Source code (.js, .sql, .ejs)
- Static assets (public/)
- package.json
- .env.example (no secrets)
- .gitignore

## What This Demonstrates

✓ Backend architecture and API design  
✓ Relational database design with complex relationships  
✓ **SQL Triggers for business logic enforcement**  
✓ **Stored Functions for analytics and complex queries**  
✓ Multi-role authorization patterns  
✓ File upload handling  
✓ Session-based authentication  
✓ RESTful API principles  


---

**Status:** Learning project | **Version:** 1.0.0 | **Node:** v14+ | **Built with:** Express.js & PostgreSQL
