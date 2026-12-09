/**
 * Ensure CRM tasks SQL table, rename legacy tasks if needed,
 * migrate app_data tasks_* → SQL rows.
 *
 * Run: node backend/scripts/migrate_tasks_to_sql.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
const service = require("../src/services/crmTaskService");
const { resolveCompanySlug } = require("../src/services/crmLeadClientService");

function parseJson(val, fallback) {
  if (val == null) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

async function tableExists(name) {
  const [rows] = await pool.query("SHOW TABLES LIKE ?", [name]);
  return rows.length > 0;
}

async function getColumns(table) {
  const [rows] = await pool.query(`SHOW COLUMNS FROM \`${table}\``);
  return rows.map((r) => r.Field);
}

async function ensureSchema() {
  const hasTasks = await tableExists("tasks");
  if (hasTasks) {
    const cols = await getColumns("tasks");
    const isLegacy = cols.includes("lead_id") && !cols.includes("external_id");
    if (isLegacy) {
      const legacyName = "tasks_legacy_v1";
      if (!(await tableExists(legacyName))) {
        console.log(`Renaming legacy tasks → ${legacyName}`);
        await pool.query(`RENAME TABLE tasks TO ${legacyName}`);
      } else {
        console.log(`Dropping conflicting legacy-shaped tasks (backup exists as ${legacyName})`);
        await pool.query("DROP TABLE tasks");
      }
    }
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      external_id VARCHAR(191) NOT NULL,
      company_id VARCHAR(100) NOT NULL,
      branch_id VARCHAR(128) NULL,
      sub_branch_id VARCHAR(128) NULL,
      title VARCHAR(500) NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'To do',
      priority VARCHAR(30) NULL DEFAULT 'Normal',
      start_date VARCHAR(100) NULL,
      deadline VARCHAR(150) NULL,
      due_time VARCHAR(50) NULL,
      source VARCHAR(50) NULL,
      source_id VARCHAR(191) NULL,
      source_name VARCHAR(255) NULL,
      milestone VARCHAR(150) NULL,
      related_to VARCHAR(255) NULL,
      assigned_to VARCHAR(255) NULL,
      assigned_to_id VARCHAR(100) NULL,
      assigned_to_email VARCHAR(191) NULL,
      collaborators TEXT NULL,
      labels_json JSON NULL,
      points VARCHAR(50) NULL,
      description TEXT NULL,
      is_recurring TINYINT(1) NOT NULL DEFAULT 0,
      client_name VARCHAR(255) NULL,
      client_email VARCHAR(191) NULL,
      project_name VARCHAR(255) NULL,
      data_json JSON NULL,
      created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL,
      PRIMARY KEY (id),
      UNIQUE KEY uk_tasks_external (external_id),
      KEY idx_tasks_tenant (company_id, branch_id, status, deleted_at),
      KEY idx_tasks_assigned (assigned_to, deleted_at),
      KEY idx_tasks_sub (sub_branch_id, deleted_at),
      KEY idx_tasks_source (source, source_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const ok = await tableExists("tasks");
  console.log("Schema ensured:", { tasks: ok });
  if (!ok) throw new Error("Failed to create tasks table");
}

async function loadAppDataTasks() {
  const [rows] = await pool.query(
    "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'tasks%'"
  );
  const map = new Map();

  for (const row of rows || []) {
    const key = String(row.module_key || "");
    const arr = parseJson(row.data_json, []);
    if (!Array.isArray(arr)) continue;

    let companyHint = null;
    if (key === "tasks" || key === "tasks_all") companyHint = null;
    else if (key.startsWith("tasks_")) companyHint = key.slice("tasks_".length);

    for (const item of arr) {
      if (!item || !item.id) continue;
      const id = String(item.id).toLowerCase().trim();
      const existing = map.get(id);
      const withComp = {
        ...item,
        companyId: item.companyId || companyHint || item.company_id || "tech",
      };
      // Prefer company-scoped copy over generic "tasks" blob when both exist
      if (!existing || (companyHint && companyHint !== "all" && companyHint !== "1")) {
        map.set(id, withComp);
      } else if (!existing.companyId && withComp.companyId) {
        map.set(id, withComp);
      }
    }
  }

  return Array.from(map.values());
}

async function migrate() {
  await ensureSchema();
  const items = await loadAppDataTasks();
  console.log(`Found ${items.length} unique tasks in app_data`);

  let ok = 0;
  let fail = 0;
  for (const t of items) {
    try {
      const slug = (await resolveCompanySlug(t.companyId)) || "tech";
      await service.upsertTask({ ...t, companyId: slug });
      ok += 1;
    } catch (err) {
      fail += 1;
      console.warn("migrate fail", t.id, err.message);
    }
  }

  const [[{ n }]] = await pool.query(
    "SELECT COUNT(*) AS n FROM tasks WHERE deleted_at IS NULL"
  );
  console.log({ migratedOk: ok, migratedFail: fail, sqlRows: n });
}

migrate()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
