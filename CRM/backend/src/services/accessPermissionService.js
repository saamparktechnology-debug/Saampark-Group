/**
 * SQL-first permission helpers (modules / role / user / company).
 * app_data remains optional dual-write for transition.
 */
const pool = require("../config/db");

const ACTIONS = ["view", "add", "edit", "delete", "lockUnlock"];

function roleIdFromParam(roleId) {
  const r = String(roleId || "").toLowerCase().replace(/_/g, " ").trim();
  if (r === "1" || r.includes("super")) return 1;
  if (r === "5" || (r.includes("sub") && r.includes("branch"))) return 5;
  if (r === "2" || (r.includes("admin") && !r.includes("super"))) return 2;
  if (r === "3" || r.includes("team")) return 3;
  if (r === "4" || r.includes("client")) return 4;
  const n = Number(roleId);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function roleLabelFromId(id) {
  if (id === 1) return "Super Admin";
  if (id === 2) return "Admin";
  if (id === 5) return "Sub-Branch Admin";
  if (id === 3) return "Teams";
  if (id === 4) return "Clients";
  return String(id);
}

async function listModules({ includeInactive = false } = {}) {
  const sql = includeInactive
    ? "SELECT * FROM modules ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM modules WHERE is_active = 1 ORDER BY sort_order ASC, id ASC";
  const [rows] = await pool.execute(sql);
  return rows;
}

async function getPermissionMap() {
  const [rows] = await pool.execute("SELECT id, module, action FROM permissions");
  const map = new Map();
  for (const r of rows) {
    map.set(`${String(r.module).toLowerCase()}::${String(r.action).toLowerCase()}`, r.id);
  }
  return map;
}

async function matrixFromGrants(rows) {
  const matrix = {};
  for (const r of rows) {
    if (!matrix[r.module]) {
      matrix[r.module] = { view: false, add: false, edit: false, delete: false, lockUnlock: false };
    }
    if (r.granted) {
      matrix[r.module][r.action] = true;
    }
  }
  return matrix;
}

async function getRoleMatrixFromSql(roleParam) {
  const roleId = roleIdFromParam(roleParam);
  if (!roleId) return null;
  const [rows] = await pool.execute(
    `SELECT p.module, p.action, rp.granted
     FROM role_permissions rp
     JOIN permissions p ON p.id = rp.permission_id
     WHERE rp.role_id = ?`,
    [roleId]
  );
  if (!rows.length) return null;
  return matrixFromGrants(rows);
}

async function getUserMatrixFromSql(userId) {
  const numeric = Number(userId);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    const [users] = await pool.execute(
      "SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1",
      [String(userId), String(userId)]
    );
    if (!users.length) return null;
    userId = users[0].id;
  }
  const [rows] = await pool.execute(
    `SELECT p.module, p.action, up.granted
     FROM user_permissions up
     JOIN permissions p ON p.id = up.permission_id
     WHERE up.user_id = ?`,
    [userId]
  );
  if (!rows.length) return null;
  return matrixFromGrants(rows);
}

async function saveRoleMatrixToSql(roleParam, matrix) {
  const roleId = roleIdFromParam(roleParam);
  if (!roleId) throw new Error("Unknown role");
  const permMap = await getPermissionMap();
  await pool.execute("DELETE FROM role_permissions WHERE role_id = ?", [roleId]);
  let n = 0;
  for (const [mod, actions] of Object.entries(matrix || {})) {
    if (!actions || typeof actions !== "object") continue;
    for (const [act, val] of Object.entries(actions)) {
      if (!val) continue;
      const pid = permMap.get(`${String(mod).toLowerCase()}::${String(act).toLowerCase()}`);
      if (!pid) continue;
      await pool.execute(
        "INSERT INTO role_permissions (role_id, permission_id, granted) VALUES (?, ?, 1)",
        [roleId, pid]
      );
      n++;
    }
  }
  return { roleId, grants: n };
}

async function saveUserMatrixToSql(userIdParam, matrix) {
  let userId = Number(userIdParam);
  if (!Number.isFinite(userId) || userId <= 0) {
    const [users] = await pool.execute(
      "SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1",
      [String(userIdParam), String(userIdParam)]
    );
    if (!users.length) throw new Error("User not found");
    userId = users[0].id;
  }
  const permMap = await getPermissionMap();
  await pool.execute("DELETE FROM user_permissions WHERE user_id = ?", [userId]);
  let n = 0;
  for (const [mod, actions] of Object.entries(matrix || {})) {
    if (!actions || typeof actions !== "object") continue;
    for (const [act, val] of Object.entries(actions)) {
      if (!val) continue;
      const pid = permMap.get(`${String(mod).toLowerCase()}::${String(act).toLowerCase()}`);
      if (!pid) continue;
      await pool.execute(
        "INSERT INTO user_permissions (user_id, permission_id, granted) VALUES (?, ?, 1)",
        [userId, pid]
      );
      n++;
    }
  }
  return { userId, grants: n };
}

async function getAllRoleMatricesFromSql() {
  const [rows] = await pool.execute(
    `SELECT rp.role_id, p.module, p.action, rp.granted
     FROM role_permissions rp
     JOIN permissions p ON p.id = rp.permission_id`
  );
  const byRole = {};
  for (const r of rows) {
    const label = roleLabelFromId(Number(r.role_id));
    if (!byRole[label]) byRole[label] = {};
    if (!byRole[label][r.module]) {
      byRole[label][r.module] = {
        view: false,
        add: false,
        edit: false,
        delete: false,
        lockUnlock: false,
      };
    }
    if (r.granted) byRole[label][r.module][r.action] = true;
  }
  return byRole;
}

async function dualWriteAppData(moduleKey, data) {
  try {
    await pool.execute(
      `INSERT INTO app_data (module_key, data_json) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), updated_at = NOW()`,
      [moduleKey, JSON.stringify(data)]
    );
  } catch (e) {
    console.warn("dualWriteAppData:", e.message);
  }
}

async function isModuleEnabledForScope(table, idColumn, scopeId, moduleName) {
  if (!scopeId || scopeId === "all" || scopeId === "group") return true;
  const code = String(moduleName).toLowerCase().replace(/\s+/g, "_");
  try {
    const [rows] = await pool.execute(
      `SELECT t.enabled FROM ${table} t
       JOIN modules m ON m.id = t.module_id
       WHERE t.${idColumn} = ? AND (m.name = ? OR m.code = ?)
       LIMIT 1`,
      [String(scopeId), String(moduleName).trim(), code]
    );
    if (rows.length && !rows[0].enabled) return false;
  } catch (_) {
    /* table missing → ignore */
  }
  return true;
}

/**
 * Effective permission check:
 * Super Admin → true
 * company / branch / sub-branch module disabled → false
 * user override → that
 * else role grant
 */
async function can({ userId, roleId, module, action, companyId, branchId, subBranchId }) {
  if (Number(roleId) === 1) return true;
  const mod = String(module || "").trim();
  const act = String(action || "view").trim();
  if (!mod) return false;

  if (!(await isModuleEnabledForScope("company_modules", "company_id", companyId, mod))) {
    return false;
  }
  if (!(await isModuleEnabledForScope("branch_modules", "branch_id", branchId, mod))) {
    return false;
  }
  if (!(await isModuleEnabledForScope("sub_branch_modules", "sub_branch_id", subBranchId, mod))) {
    return false;
  }

  const [userPerm] = await pool.execute(
    `SELECT up.granted FROM user_permissions up
     JOIN permissions p ON p.id = up.permission_id
     WHERE up.user_id = ? AND p.module = ? AND p.action = ?
     LIMIT 1`,
    [userId, mod, act]
  );
  if (userPerm.length) return userPerm[0].granted === 1;

  const [rolePerm] = await pool.execute(
    `SELECT rp.granted FROM role_permissions rp
     JOIN permissions p ON p.id = rp.permission_id
     WHERE rp.role_id = ? AND p.module = ? AND p.action = ?
     LIMIT 1`,
    [roleId, mod, act]
  );
  if (rolePerm.length) return rolePerm[0].granted === 1;
  return false;
}

async function getCompanyModules(companyId) {
  const [rows] = await pool.execute(
    `SELECT m.id, m.code, m.name, m.category, m.sort_order,
            COALESCE(cm.enabled, 1) AS enabled
     FROM modules m
     LEFT JOIN company_modules cm
       ON cm.module_id = m.id AND cm.company_id = ?
     WHERE m.is_active = 1
     ORDER BY m.sort_order ASC, m.id ASC`,
    [String(companyId)]
  );
  return rows;
}

async function saveCompanyModules(companyId, enabledModuleNames) {
  const names = Array.isArray(enabledModuleNames) ? enabledModuleNames : [];
  const [mods] = await pool.execute("SELECT id, name FROM modules WHERE is_active = 1");
  const enabledSet = new Set(names.map((n) => String(n).trim().toLowerCase()));
  for (const m of mods) {
    const enabled = enabledSet.has(String(m.name).toLowerCase()) ? 1 : 0;
    await pool.execute(
      `INSERT INTO company_modules (company_id, module_id, enabled)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE enabled = VALUES(enabled)`,
      [String(companyId), m.id, enabled]
    );
  }
  return getCompanyModules(companyId);
}

async function getScopeModules(table, idColumn, scopeId) {
  const [rows] = await pool.execute(
    `SELECT m.id, m.code, m.name, m.category, m.sort_order,
            COALESCE(t.enabled, 1) AS enabled
     FROM modules m
     LEFT JOIN ${table} t
       ON t.module_id = m.id AND t.${idColumn} = ?
     WHERE m.is_active = 1
     ORDER BY m.sort_order ASC, m.id ASC`,
    [String(scopeId)]
  );
  return rows;
}

async function saveScopeModules(table, idColumn, scopeId, enabledModuleNames) {
  const names = Array.isArray(enabledModuleNames) ? enabledModuleNames : [];
  const [mods] = await pool.execute("SELECT id, name FROM modules WHERE is_active = 1");
  const enabledSet = new Set(names.map((n) => String(n).trim().toLowerCase()));
  for (const m of mods) {
    const enabled = enabledSet.has(String(m.name).toLowerCase()) ? 1 : 0;
    await pool.execute(
      `INSERT INTO ${table} (${idColumn}, module_id, enabled)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE enabled = VALUES(enabled)`,
      [String(scopeId), m.id, enabled]
    );
  }
  return getScopeModules(table, idColumn, scopeId);
}

async function getBranchModules(branchId) {
  return getScopeModules("branch_modules", "branch_id", branchId);
}

async function saveBranchModules(branchId, enabledModuleNames) {
  return saveScopeModules("branch_modules", "branch_id", branchId, enabledModuleNames);
}

async function getSubBranchModules(subBranchId) {
  return getScopeModules("sub_branch_modules", "sub_branch_id", subBranchId);
}

async function saveSubBranchModules(subBranchId, enabledModuleNames) {
  return saveScopeModules(
    "sub_branch_modules",
    "sub_branch_id",
    subBranchId,
    enabledModuleNames
  );
}

module.exports = {
  ACTIONS,
  roleIdFromParam,
  roleLabelFromId,
  listModules,
  getPermissionMap,
  getRoleMatrixFromSql,
  getUserMatrixFromSql,
  saveRoleMatrixToSql,
  saveUserMatrixToSql,
  getAllRoleMatricesFromSql,
  dualWriteAppData,
  can,
  getCompanyModules,
  saveCompanyModules,
  getBranchModules,
  saveBranchModules,
  getSubBranchModules,
  saveSubBranchModules,
};
