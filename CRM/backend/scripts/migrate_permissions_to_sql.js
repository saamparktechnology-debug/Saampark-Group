/**
 * Create dynamic permission tables, seed modules, migrate app_data matrices → SQL.
 * Run: node backend/scripts/migrate_permissions_to_sql.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const fs = require("fs");
const path = require("path");
const pool = require("../src/config/db");

const ACTIONS = ["view", "add", "edit", "delete", "lockUnlock"];
const ACTION_LABELS = {
  view: "View (read)",
  add: "Add (create)",
  edit: "Edit (update)",
  delete: "Delete",
  lockUnlock: "Lock / unlock",
};
const ACTION_SORT = { view: 10, add: 20, edit: 30, delete: 40, lockUnlock: 50 };

/** @type {(sql: string, params?: any[]) => Promise<any>} */
let execute = (...args) => pool.execute(...args);

const MODULE_SEED = [
  { name: "Leads", category: "crm", sort: 10 },
  { name: "Clients", category: "crm", sort: 20 },
  { name: "Quotations", category: "crm", sort: 30 },
  { name: "Estimates", category: "crm", sort: 40 },
  { name: "Invoices", category: "crm", sort: 50 },
  { name: "Payments", category: "crm", sort: 60 },
  { name: "Ecommerce", category: "crm", sort: 70 },
  { name: "Digital Marketing", category: "marketing", sort: 80 },
  { name: "Projects", category: "projects", sort: 90 },
  { name: "Tasks", category: "projects", sort: 100 },
  { name: "Subscriptions", category: "subscriptions", sort: 110 },
  { name: "EMI", category: "subscriptions", sort: 120 },
  { name: "Teams", category: "hr", sort: 130 },
  { name: "Attendance", category: "hr", sort: 140 },
  { name: "Leave", category: "hr", sort: 150 },
  { name: "Payroll", category: "hr", sort: 160 },
  { name: "Tickets", category: "support", sort: 170 },
  { name: "Knowledge base", category: "support", sort: 180 },
  { name: "Messages", category: "support", sort: 190 },
  { name: "Events", category: "support", sort: 200 },
  { name: "Notes", category: "support", sort: 210 },
  { name: "Files", category: "support", sort: 220 },
  { name: "Dashboard", category: "admin", sort: 5 },
  { name: "Companies", category: "company", sort: 230 },
  { name: "Branches", category: "company", sort: 240 },
  { name: "Departments", category: "company", sort: 250 },
  { name: "Approvals", category: "company", sort: 260 },
  { name: "Users", category: "admin", sort: 270 },
  { name: "Permissions", category: "admin", sort: 280 },
  { name: "Expenses", category: "admin", sort: 290 },
  { name: "Reports", category: "admin", sort: 300 },
  { name: "Settings", category: "admin", sort: 310 },
  { name: "Activity Logs", category: "admin", sort: 320 },
];

function toCode(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function roleIdFromKey(roleKey) {
  const r = String(roleKey || "").toLowerCase().replace(/_/g, " ").trim();
  if (r === "1" || r.includes("super")) return 1;
  if (r === "5" || (r.includes("sub") && r.includes("branch"))) return 5;
  if (r === "2" || r === "admin") return 2;
  if (r === "3" || r.includes("team")) return 3;
  if (r === "4" || r.includes("client")) return 4;
  return null;
}

function roleNameFromId(id) {
  if (id === 1) return "Super Admin";
  if (id === 2) return "Admin";
  if (id === 5) return "Sub-Branch Admin";
  if (id === 3) return "Teams";
  if (id === 4) return "Clients";
  return String(id);
}

/** Default matrix when app_data has nothing */
function defaultMatrixForRole(roleId) {
  const allTrue = () => ({ view: true, add: true, edit: true, delete: true, lockUnlock: true });
  const matrix = {};
  for (const m of MODULE_SEED) {
    if (m.name === "Dashboard") {
      matrix[m.name] = { view: true, add: false, edit: false, delete: false, lockUnlock: false };
      continue;
    }
    if (roleId === 1) {
      matrix[m.name] = allTrue();
    } else if (roleId === 2 || roleId === 5) {
      matrix[m.name] = { view: true, add: true, edit: true, delete: true, lockUnlock: m.name === "Leads" };
    } else if (roleId === 3) {
      const restricted = ["Companies", "Branches", "Permissions", "Payroll", "Settings"].includes(m.name);
      matrix[m.name] = {
        view: !restricted,
        add: !restricted,
        edit: !restricted,
        delete: false,
        lockUnlock: false,
      };
    } else if (roleId === 4) {
      const allowed = [
        "Dashboard", "Projects", "Tasks", "Subscriptions", "EMI", "Invoices",
        "Quotations", "Digital Marketing", "Payments", "Tickets", "Knowledge base",
        "Messages", "Files", "Settings", "Leads", "Estimates",
      ];
      const on = allowed.includes(m.name);
      matrix[m.name] = {
        view: on,
        add: on && ["Tickets", "Messages", "Leads"].includes(m.name),
        edit: on && ["Tickets", "Leads"].includes(m.name),
        delete: false,
        lockUnlock: false,
      };
    } else {
      matrix[m.name] = { view: false, add: false, edit: false, delete: false, lockUnlock: false };
    }
  }
  if (matrix.Leads && (roleId === 1 || roleId === 2)) {
    matrix.Leads.lockUnlock = true;
  }
  return matrix;
}

async function runSqlFile() {
  const files = ["002_dynamic_permissions.sql", "007_module_actions.sql"];
  for (const file of files) {
    const sqlPath = path.join(__dirname, "../migrations", file);
    if (!fs.existsSync(sqlPath)) continue;
    const raw = fs.readFileSync(sqlPath, "utf8");
    const statements = raw
      .split(/;\s*\n/)
      .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
      .filter((s) => s.length > 10);
    for (const stmt of statements) {
      try {
        await execute(stmt);
      } catch (e) {
        if (!String(e.message).includes("already exists")) {
          console.warn("SQL warn:", e.message.slice(0, 160));
        }
      }
    }
    console.log(`Tables ensured from ${file}`);
  }
}

function actionsForModuleName(name) {
  if (name === "Dashboard") return ["view"];
  const base =
    name === "Leads" ? ACTIONS : ACTIONS.filter((a) => a !== "lockUnlock");
  return base;
}

async function seedModuleActions(moduleIdByName) {
  let n = 0;
  for (const [name, moduleId] of moduleIdByName.entries()) {
    for (const action of actionsForModuleName(name)) {
      await execute(
        `INSERT INTO module_actions (module_id, action, label, sort_order)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE label = VALUES(label), sort_order = VALUES(sort_order)`,
        [moduleId, action, ACTION_LABELS[action] || action, ACTION_SORT[action] || 0]
      );
      n++;
    }
  }
  return n;
}

/** Populate module_actions when modules already exist (post-migration backfill). */
async function backfillModuleActions(conn) {
  const prev = execute;
  execute = (...args) => conn.execute(...args);
  try {
    const [rows] = await conn.execute("SELECT id, name FROM modules");
    const moduleIdByName = new Map(rows.map((r) => [r.name, r.id]));
    return await seedModuleActions(moduleIdByName);
  } finally {
    execute = prev;
  }
}

async function seedModulesAndPermissions() {
  const moduleIdByName = new Map();
  for (const m of MODULE_SEED) {
    const code = toCode(m.name);
    await execute(
      `INSERT INTO modules (code, name, category, sort_order, is_active)
       VALUES (?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE category = VALUES(category), sort_order = VALUES(sort_order), is_active = 1`,
      [code, m.name, m.category, m.sort]
    );
    const [rows] = await execute("SELECT id FROM modules WHERE name = ? LIMIT 1", [m.name]);
    if (rows[0]) moduleIdByName.set(m.name, rows[0].id);
  }

  for (const [name, moduleId] of moduleIdByName.entries()) {
    const actions = name === "Leads" ? ACTIONS : ACTIONS.filter((a) => a !== "lockUnlock");
    // Dashboard: view only permission row still useful
    const acts = name === "Dashboard" ? ["view"] : actions;
    for (const action of acts) {
      await execute(
        `INSERT INTO permissions (module_id, module, action, description)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE module_id = VALUES(module_id), description = VALUES(description)`,
        [moduleId, name, action, `${name} · ${action}`]
      );
    }
  }
  console.log("Seeded modules:", moduleIdByName.size);
  return moduleIdByName;
}

async function loadPermissionMap() {
  const [rows] = await execute("SELECT id, module, action FROM permissions");
  const map = new Map();
  for (const r of rows) {
    map.set(`${String(r.module).toLowerCase()}::${String(r.action).toLowerCase()}`, r.id);
  }
  return map;
}

async function replaceRoleMatrix(roleId, matrix, permMap) {
  await execute("DELETE FROM role_permissions WHERE role_id = ?", [roleId]);
  const pairs = [];
  for (const [mod, actions] of Object.entries(matrix || {})) {
    if (!actions || typeof actions !== "object") continue;
    for (const [act, val] of Object.entries(actions)) {
      if (!val) continue;
      const pid = permMap.get(`${String(mod).toLowerCase()}::${String(act).toLowerCase()}`);
      if (pid) pairs.push([roleId, pid, 1]);
    }
  }
  for (const [role_id, permission_id, granted] of pairs) {
    await execute(
      "INSERT IGNORE INTO role_permissions (role_id, permission_id, granted) VALUES (?, ?, ?)",
      [role_id, permission_id, granted]
    );
  }
  return pairs.length;
}

async function replaceUserMatrix(userId, matrix, permMap) {
  await execute("DELETE FROM user_permissions WHERE user_id = ?", [userId]);
  let n = 0;
  for (const [mod, actions] of Object.entries(matrix || {})) {
    if (!actions || typeof actions !== "object") continue;
    for (const [act, val] of Object.entries(actions)) {
      if (!val) continue;
      const pid = permMap.get(`${String(mod).toLowerCase()}::${String(act).toLowerCase()}`);
      if (!pid) continue;
      await execute(
        "INSERT IGNORE INTO user_permissions (user_id, permission_id, granted) VALUES (?, ?, 1)",
        [userId, pid]
      );
      n++;
    }
  }
  return n;
}

async function migrateAppDataRoleMatrices(permMap) {
  const [rows] = await execute(
    "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'role_permissions_matrix_%'"
  );
  let migrated = 0;
  const seenRoles = new Set();
  for (const row of rows) {
    const part = row.module_key.replace("role_permissions_matrix_", "");
    const roleId = roleIdFromKey(part);
    if (!roleId) continue;
    let matrix;
    try {
      matrix = typeof row.data_json === "string" ? JSON.parse(row.data_json) : row.data_json;
    } catch {
      continue;
    }
    const count = await replaceRoleMatrix(roleId, matrix, permMap);
    console.log(`  role ${roleNameFromId(roleId)} ← app_data (${count} grants)`);
    seenRoles.add(roleId);
    migrated++;
  }

  // Ensure all system roles have something
  for (const roleId of [1, 2, 3, 4, 5]) {
    if (seenRoles.has(roleId)) continue;
    const [existing] = await execute(
      "SELECT COUNT(*) c FROM role_permissions WHERE role_id = ?",
      [roleId]
    );
    if (existing[0].c > 0) continue;
    // Sub-Branch Admin mirrors Admin when no dedicated app_data matrix exists
    if (roleId === 5) {
      await execute("DELETE FROM role_permissions WHERE role_id = 5");
      await execute(
        `INSERT INTO role_permissions (role_id, permission_id, granted)
         SELECT 5, permission_id, granted FROM role_permissions WHERE role_id = 2`
      );
      const [c] = await execute(
        "SELECT COUNT(*) c FROM role_permissions WHERE role_id = 5"
      );
      console.log(`  role Sub-Branch Admin ← copy Admin (${c[0].c} grants)`);
      continue;
    }
    const matrix = defaultMatrixForRole(roleId);
    const count = await replaceRoleMatrix(roleId, matrix, permMap);
    console.log(`  role ${roleNameFromId(roleId)} ← defaults (${count} grants)`);
  }
  return migrated;
}

async function migrateAppDataUserMatrices(permMap) {
  const [rows] = await execute(
    "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'user_permissions_matrix_%'"
  );
  let migrated = 0;
  for (const row of rows) {
    const rawKey = row.module_key.replace("user_permissions_matrix_", "");
    let matrix;
    try {
      matrix = typeof row.data_json === "string" ? JSON.parse(row.data_json) : row.data_json;
    } catch {
      continue;
    }
    if (!matrix || typeof matrix !== "object" || Object.keys(matrix).length === 0) continue;

    let userId = null;
    if (/^\d+$/.test(rawKey)) {
      userId = Number(rawKey);
    } else {
      const emailGuess = rawKey.replace(/_/g, (m, offset, str) => {
        // crude: last _saampark.com style — try match users by LIKE
        return m;
      });
      // Try email with @ restored: foo_bar_com → not reliable; lookup by normalized email
      const [users] = await execute(
        `SELECT id, email FROM users WHERE LOWER(REPLACE(REPLACE(email,'@','_'),'.','_')) = ? OR id = ? LIMIT 1`,
        [rawKey, rawKey]
      );
      if (users[0]) userId = users[0].id;
      else {
        const maybeEmail = rawKey.includes("_")
          ? rawKey.replace(/_([^_]+)$/, "@$1").replace(/_/g, (match, off, s) => {
              // too hacky — skip
              return match;
            })
          : null;
        void maybeEmail;
        void emailGuess;
      }
    }

    if (!userId) {
      // Skip keys that are emails we can't resolve cleanly if already migrated by id twin
      continue;
    }

    const n = await replaceUserMatrix(userId, matrix, permMap);
    if (n > 0) {
      console.log(`  user ${userId} ← app_data (${n} grants)`);
      migrated++;
    }
  }
  return migrated;
}

async function migrateUsersPermissionsJson(permMap) {
  const [users] = await execute(
    `SELECT id, permissions FROM users
     WHERE permissions IS NOT NULL AND CAST(permissions AS CHAR) NOT IN ('', 'null', '{}')`
  );
  let n = 0;
  for (const u of users) {
    let perm;
    try {
      perm = typeof u.permissions === "string" ? JSON.parse(u.permissions) : u.permissions;
    } catch {
      continue;
    }
    if (perm?.actionMatrix && typeof perm.actionMatrix === "object") {
      const count = await replaceUserMatrix(u.id, perm.actionMatrix, permMap);
      if (count > 0) {
        console.log(`  user ${u.id} ← users.permissions.actionMatrix (${count})`);
        n++;
      }
      continue;
    }
    if (Array.isArray(perm?.allowedModules) && perm.allowedModules.length) {
      // Only seed if user has no SQL overrides yet
      const [ex] = await execute(
        "SELECT COUNT(*) c FROM user_permissions WHERE user_id = ?",
        [u.id]
      );
      if (ex[0].c > 0) continue;
      const matrix = {};
      for (const mod of perm.allowedModules) {
        matrix[mod] = { view: true, add: true, edit: true, delete: false, lockUnlock: false };
      }
      const count = await replaceUserMatrix(u.id, matrix, permMap);
      if (count > 0) {
        console.log(`  user ${u.id} ← allowedModules (${count})`);
        n++;
      }
    }
  }
  return n;
}

async function seedCompanyModules(moduleIdByName) {
  const [companies] = await execute("SELECT id, slug FROM companies");
  let n = 0;
  for (const c of companies) {
    const keys = [String(c.id), c.slug].filter(Boolean);
    for (const companyKey of keys) {
      for (const [, moduleId] of moduleIdByName.entries()) {
        await execute(
          `INSERT INTO company_modules (company_id, module_id, enabled)
           VALUES (?, ?, 1)
           ON DUPLICATE KEY UPDATE enabled = 1`,
          [companyKey, moduleId]
        );
        n++;
      }
    }
  }
  console.log("company_modules rows upserted:", n);
}

async function ensureSubBranchAdminRole() {
  await execute(
    `INSERT INTO roles (id, name, description) VALUES (5, 'Sub-Branch Admin', 'Manages assigned sub-branch only')
     ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description)`
  );
}

async function countTable(table) {
  const [rows] = await execute(`SELECT COUNT(*) c FROM \`${table}\``);
  return Number(rows[0].c) || 0;
}

/**
 * @param {import('mysql2/promise').PoolConnection} conn
 * @param {{ skipSqlFile?: boolean; quiet?: boolean }} [options]
 */
async function migratePermissionsToSql(conn, options = {}) {
  const { skipSqlFile = false, quiet = false } = options;
  const log = quiet ? () => {} : (...a) => console.log(...a);

  const prevExecute = execute;
  execute = (...args) => conn.execute(...args);
  try {
    log("=== Dynamic permissions migration ===");
    if (!skipSqlFile) await runSqlFile();
    await ensureSubBranchAdminRole();
    const moduleIdByName = await seedModulesAndPermissions();
    const moduleActionCount = await seedModuleActions(moduleIdByName);
    log("module_actions rows upserted:", moduleActionCount);
    const permMap = await loadPermissionMap();
    log("permissions rows:", permMap.size);

    log("Migrating role matrices...");
    await migrateAppDataRoleMatrices(permMap);

    log("Migrating user matrices (app_data)...");
    await migrateAppDataUserMatrices(permMap);

    log("Migrating users.permissions JSON...");
    await migrateUsersPermissionsJson(permMap);

    log("Seeding company_modules...");
    await seedCompanyModules(moduleIdByName);

    const stats = {
      modules: await countTable("modules"),
      module_actions: await countTable("module_actions"),
      permissions: await countTable("permissions"),
      role_permissions: await countTable("role_permissions"),
      user_permissions: await countTable("user_permissions"),
      company_modules: await countTable("company_modules"),
    };
    log("=== permissions migration stats ===", stats);
    return stats;
  } finally {
    execute = prevExecute;
  }
}

async function main() {
  const conn = await pool.getConnection();
  try {
    await migratePermissionsToSql(conn, { skipSqlFile: false });
  } finally {
    conn.release();
    await pool.end();
  }
}

if (require.main === module) {
  main().catch(async (e) => {
    console.error(e);
    try {
      await pool.end();
    } catch {}
    process.exit(1);
  });
}

module.exports = {
  migratePermissionsToSql,
  backfillModuleActions,
  MODULE_SEED,
  ACTIONS,
};