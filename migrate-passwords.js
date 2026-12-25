// Run once after importing an old database:  npm run migrate-passwords
// Replaces plain-text passwords with bcrypt hashes. Users keep the same password.
// Safe to run again: passwords that are already hashed are skipped.
const pool = require("./db");
const { hashPassword } = require("./authentication");

const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$.{53}$/;

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("ALTER TABLE Users ALTER COLUMN Pass TYPE VARCHAR(255)");

    const { rows: users } = await client.query("SELECT User_ID, Pass FROM Users FOR UPDATE");
    let updated = 0;
    for (const user of users) {
      if (BCRYPT_HASH.test(user.pass)) continue;
      await client.query("UPDATE Users SET Pass = $1 WHERE User_ID = $2", [
        await hashPassword(user.pass),
        user.user_id,
      ]);
      updated++;
    }

    await client.query("COMMIT");
    console.log(`Done on ${process.env.DB_HOST}: ${updated} hashed, ${users.length - updated} already hashed.`);
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

migrate()
  .catch((error) => {
    console.error("Migration failed, nothing was changed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
