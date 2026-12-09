/** Role id ↔ name (SQL `roles` table). Sub-Branch Admin = 5 */
const ROLE = {
  SUPER_ADMIN: 1,
  ADMIN: 2,
  TEAMS: 3,
  CLIENTS: 4,
  SUB_BRANCH_ADMIN: 5,
};

function roleNameFromId(roleId) {
  const id = Number(roleId);
  if (id === ROLE.SUPER_ADMIN) return 'Super Admin';
  if (id === ROLE.ADMIN) return 'Admin';
  if (id === ROLE.CLIENTS) return 'Clients';
  if (id === ROLE.SUB_BRANCH_ADMIN) return 'Sub-Branch Admin';
  return 'Teams';
}

function roleIdFromBody(role, role_id) {
  if (role_id !== undefined && role_id !== null && role_id !== '') {
    return parseInt(role_id, 10);
  }
  const rLower = String(role || '').toLowerCase();
  if (rLower.includes('super')) return ROLE.SUPER_ADMIN;
  if (rLower.includes('sub') && rLower.includes('branch')) return ROLE.SUB_BRANCH_ADMIN;
  if (rLower.includes('client')) return ROLE.CLIENTS;
  if (rLower.includes('admin')) return ROLE.ADMIN;
  return ROLE.TEAMS;
}

async function ensureSubBranchAdminRole(pool) {
  try {
    await pool.execute(
      `INSERT INTO roles (id, name, description) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description)`,
      [ROLE.SUB_BRANCH_ADMIN, 'Sub-Branch Admin', 'Manages users within assigned sub-branch only']
    );
  } catch {
    try {
      await pool.execute(
        `INSERT IGNORE INTO roles (id, name, description) VALUES (?, ?, ?)`,
        [ROLE.SUB_BRANCH_ADMIN, 'Sub-Branch Admin', 'Manages users within assigned sub-branch only']
      );
    } catch {}
  }
}

module.exports = {
  ROLE,
  roleNameFromId,
  roleIdFromBody,
  ensureSubBranchAdminRole,
};