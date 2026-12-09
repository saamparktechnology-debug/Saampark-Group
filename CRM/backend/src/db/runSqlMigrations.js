const fs = require("fs");
const path = require("path");
const {
  ensureCrmLegacyRenamesBeforeMigration,
  tableExists,
} = require("./crmLegacySchema");

const MIGRATIONS_DIR = path.join(__dirname, "../../migrations");

function splitSqlStatements(raw) {
  return raw
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.replace(/--[^\r\n]*/g, "").trim())
    .filter((s) => s.length > 10 && !/^SET\s+FOREIGN_KEY_CHECKS\s*=/i.test(s));
}

function listMigrationFiles() {
  if (!fs.existsSync(MIGRATIONS_DIR)) return [];
  const files = fs.readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith(".sql"));
  const numbered = files
    .filter((f) => /^\d{3}_/.test(f))
    .sort((a, b) => a.localeCompare(b));
  const masters = files.filter((f) => f === "masters_migration.sql");
  return [...numbered, ...masters];
}

async function ensureMigrationsTable(conn) {
  await conn.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      filename VARCHAR(255) NOT NULL,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY uk_schema_migrations_filename (filename)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
}

async function isApplied(conn, filename) {
  const [rows] = await conn.execute(
    "SELECT 1 FROM schema_migrations WHERE filename = ? LIMIT 1",
    [filename]
  );
  return rows.length > 0;
}

async function markApplied(conn, filename) {
  await conn.execute(
    "INSERT IGNORE INTO schema_migrations (filename) VALUES (?)",
    [filename]
  );
}

/** Existing installs were bootstrapped via migrate.js — replaying 001 often hits FK conflicts. */
async function bootstrapLegacyInstall(conn) {
  const [rows] = await conn.execute("SELECT COUNT(*) AS c FROM schema_migrations");
  if (Number(rows[0].c) > 0) return;

  if (await tableExists(conn, "companies")) {
    await markApplied(conn, "001_crm_final_schema.sql");
    console.log(
      "[migrations] Existing database (companies present) — skipped replay of 001_crm_final_schema.sql"
    );
  }
}

async function executeStatements(conn, statements, filename) {
  for (const stmt of statements) {
    try {
      await conn.execute(stmt);
    } catch (err) {
      const msg = String(err.message || err);
      if (/Duplicate column name/i.test(msg)) continue;
      if (/Duplicate key name/i.test(msg)) continue;
      if (/already exists/i.test(msg)) continue;
      if (/errno: 150/i.test(msg) || /Foreign key constraint/i.test(msg)) {
        console.warn(`[migrations] ${filename}: skipped statement (FK): ${msg}`);
        continue;
      }
      throw new Error(`${filename}: ${msg}\nStatement: ${stmt.slice(0, 200)}...`);
    }
  }
}

/**
 * Apply pending .sql migrations from backend/migrations (tracked in schema_migrations).
 * @param {import('mysql2/promise').PoolConnection} conn
 */
async function runSqlMigrations(conn) {
  if (process.env.SKIP_SQL_MIGRATIONS === "1") {
    console.log("[migrations] SKIP_SQL_MIGRATIONS=1 — skipping SQL files");
    return { applied: [], skipped: true };
  }

  await ensureMigrationsTable(conn);
  await bootstrapLegacyInstall(conn);
  const files = listMigrationFiles();
  const applied = [];

  for (const filename of files) {
    if (await isApplied(conn, filename)) continue;

    await ensureCrmLegacyRenamesBeforeMigration(conn, filename);

    const sqlPath = path.join(MIGRATIONS_DIR, filename);
    const raw = fs.readFileSync(sqlPath, "utf8");
    const statements = splitSqlStatements(raw);
    if (statements.length === 0) {
      console.warn(`[migrations] No statements in ${filename}, marking applied`);
      await markApplied(conn, filename);
      continue;
    }

    console.log(`[migrations] Applying ${filename} (${statements.length} statements)...`);
    await executeStatements(conn, statements, filename);
    await markApplied(conn, filename);
    applied.push(filename);
    console.log(`[migrations] Applied ${filename}`);
  }

  if (applied.length === 0) {
    console.log("[migrations] Database schema migrations are up to date.");
  }

  return { applied, skipped: false };
}

module.exports = { runSqlMigrations, listMigrationFiles, MIGRATIONS_DIR };