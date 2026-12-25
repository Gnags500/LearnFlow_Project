const pool = require("./db");

// Finds out how a user is connected to a course:
// "instructor" (teaches it), "student" (enrolled in it), or null (neither).
async function getCourseRole(userId, courseId) {
  if (!userId || !courseId) return null;

  const instructor = await pool.query(
    `SELECT 1 FROM Course c
     JOIN Instructor i ON c.Instructor_ID = i.Instructor_ID
     WHERE i.User_ID = $1 AND c.Course_ID = $2`,
    [userId, courseId]
  );
  if (instructor.rows.length > 0) return "instructor";

  const student = await pool.query(
    `SELECT 1 FROM Enroll e
     JOIN Student s ON e.Student_ID = s.Student_ID
     WHERE s.User_ID = $1 AND e.Course_ID = $2`,
    [userId, courseId]
  );
  return student.rows.length > 0 ? "student" : null;
}

// Middleware for /course/:courseId/... routes.
// Usage: requireCourseRole("instructor") or requireCourseRole("student", "instructor")
function requireCourseRole(...allowedRoles) {
  return async (req, res, next) => {
    try {
      const userId = req.session.userId;
      const courseId = req.params.courseId;
      if (!userId) return res.redirect("/users/login");

      const role = await getCourseRole(userId, courseId);
      if (allowedRoles.includes(role)) return next();

      // Someone who has not joined the course is sent to its public page.
      if (role === null && req.method === "GET") {
        return res.redirect(`/course/${encodeURIComponent(courseId)}/details`);
      }
      return res.status(403).send("You do not have permission to do this.");
    } catch (error) {
      console.error("Error checking course permission:", error);
      res.status(500).send("An error occurred while checking your permission.");
    }
  };
}

module.exports = { getCourseRole, requireCourseRole };
