/**
 * Ensure CRM projects SQL table, rename legacy projects if needed,
 * migrate app_data projects_* → SQL rows.
 *
 * Run: node backend/scripts/migrate_projects_to_sql.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
const service = require("../src/services/crmProjectService");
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
  const hasProjects = await tableExists("projects");
  if (hasProjects) {
    const cols = await getColumns("projects");
    const isLegacy = cols.includes("client_id") && !cols.includes("external_id");
    if (isLegacy) {
      const legacyName = "projects_legacy_v1";
      if (!(await tableExists(legacyName))) {
        console.log(`Renaming legacy projects → ${legacyName}`);
        await pool.query(`RENAME TABLE projects TO ${legacyName}`);
      } else {
        console.log(`Dropping conflicting legacy-shaped projects (backup exists as ${legacyName})`);
        await pool.query("DROP TABLE projects");
      }
    }
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      external_id VARCHAR(191) NOT NULL,
      company_id VARCHAR(100) NOT NULL,
      branch_id VARCHAR(128) NULL,
      sub_branch_id VARCHAR(128) NULL,
      title VARCHAR(500) NOT NULL,
      project_type VARCHAR(50) NULL,
      client_name VARCHAR(255) NULL,
      client_external_id VARCHAR(191) NULL,
      client_email VARCHAR(191) NULL,
      client_phone VARCHAR(50) NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'Open',
      progress INT NOT NULL DEFAULT 0,
      price VARCHAR(100) NULL,
      paid_amount VARCHAR(100) NULL,
      due_amount VARCHAR(100) NULL,
      payment_status VARCHAR(50) NULL,
      category VARCHAR(150) NULL,
      start_date VARCHAR(100) NULL,
      deadline VARCHAR(150) NULL,
      description TEXT NULL,
      invoice_id VARCHAR(191) NULL,
      invoice_number VARCHAR(191) NULL,
      starred TINYINT(1) NOT NULL DEFAULT 0,
      labels_json JSON NULL,
      members_json JSON NULL,
      milestones_json JSON NULL,
      data_json JSON NULL,
      created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL,
      PRIMARY KEY (id),
      UNIQUE KEY uk_projects_external (external_id),
      KEY idx_projects_tenant (company_id, branch_id, status, deleted_at),
      KEY idx_projects_client (client_name, deleted_at),
      KEY idx_projects_sub (sub_branch_id, deleted_at),
      KEY idx_projects_invoice (invoice_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const ok = await tableExists("projects");
  console.log("Schema ensured:", { projects: ok });
  if (!ok) throw new Error("Failed to create projects table");
}

async function loadAppDataProjects() {
  const [rows] = await pool.query(
    "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'projects%'"
  );
  const map = new Map();

  for (const row of rows || []) {
    const key = String(row.module_key || "");
    const arr = parseJson(row.data_json, []);
    if (!Array.isArray(arr)) continue;

    let companyHint = null;
    if (key === "projects" || key === "projects_all") companyHint = null;
    else if (key.startsWith("projects_")) companyHint = key.slice("projects_".length);

    for (const item of arr) {
      if (!item || !item.id) continue;
      const id = String(item.id).toLowerCase().trim();
      const withComp = {
        ...item,
        companyId: item.companyId || companyHint || item.company_id || "tech",
      };
      const existing = map.get(id);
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
  const items = await loadAppDataProjects();
  console.log(`Found ${items.length} unique projects in app_data`);

  let ok = 0;
  let fail = 0;
  for (const p of items) {
    try {
      const slug = (await resolveCompanySlug(p.companyId)) || "tech";
      await service.upsertProject({ ...p, companyId: slug });
      ok += 1;
    } catch (err) {
      fail += 1;
      console.warn("migrate fail", p.id, err.message);
    }
  }

  const [[{ n }]] = await pool.query(
    "SELECT COUNT(*) AS n FROM projects WHERE deleted_at IS NULL"
  );
  console.log({ migratedOk: ok, migratedFail: fail, sqlRows: n });
}

migrate()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
