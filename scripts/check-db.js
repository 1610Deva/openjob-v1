import pool from "../src/config/database.js";

try {
  const result = await pool.query(`
    SELECT
      current_database() AS database,
      current_user AS username,
      NOW() AS server_time
  `);

  console.log("Database connection successful!");
  console.table(result.rows);
} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
