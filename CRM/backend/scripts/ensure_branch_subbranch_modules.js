/**
 * Ensure branch_modules + sub_branch_modules tables exist.
 * Usage: node backend/scripts/ensure_branch_subbranch_modules.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const fs = require("fs");
const path = require("path");
const pool = require("../src/config/db");

async function main() {
  const sqlPath = path.join(__dirname, "../migrations/003_branch_subbranch_modules.sql");
  const raw = fs.readFileSync(sqlPath, "utf8");
  const statements = raw
    .split(/;\s*\n/)
    .map((s) => s.replace(/--.*$/gm, "").trim())
    .filter((s) => s.length > 10);

  for (const stmt of statements) {
    await pool.execute(stmt);
  }

  const [b] = await pool.execute("SHOW TABLES LIKE 'branch_modules'");
  const [s] = await pool.execute("SHOW TABLES LIKE 'sub_branch_modules'");
  console.log({
    branch_modules: b.length > 0,
    sub_branch_modules: s.length > 0,
  });
  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  try {
    await pool.end();
  } catch {}
  process.exit(1);
});
