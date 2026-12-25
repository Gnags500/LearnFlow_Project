const bcrypt = require("bcryptjs");
const pool = require("./db");

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function authenticateUserByEmailAndPassword(email, password) {
  try {
    if (!email || !password) return null;

    const result = await pool.query("SELECT * FROM Users WHERE Email = $1", [email]);
    const user = result.rows[0];
    if (!user) return null;

    // user.pass is a bcrypt hash. Old plain-text passwords never match,
    // so run "npm run migrate-passwords" once on an old database.
    const passwordMatches = await bcrypt.compare(password, user.pass);
    return passwordMatches ? user : null;
  } catch (error) {
    console.error("Error occurred during user authentication:", error);
    return null;
  }
}

module.exports = { authenticateUserByEmailAndPassword, hashPassword };
