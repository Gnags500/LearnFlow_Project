// Gives one user a new random password and prints it:
//   npm run reset-password -- user@example.com
const crypto = require("crypto");
const pool = require("./db");
const { hashPassword } = require("./authentication");

async function resetPassword(email) {
  if (!email) throw new Error("Usage: npm run reset-password -- user@example.com");

  const newPassword = crypto.randomBytes(12).toString("base64url");
  const result = await pool.query("UPDATE Users SET Pass = $1 WHERE Email = $2", [
    await hashPassword(newPassword),
    email,
  ]);
  if (result.rowCount === 0) throw new Error(`No user found with email ${email}`);
  console.log(`New password for ${email}: ${newPassword}`);
}

resetPassword(process.argv[2])
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
