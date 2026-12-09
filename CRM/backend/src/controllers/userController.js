const pool = require('../config/db');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { ROLE, roleNameFromId, roleIdFromBody, ensureSubBranchAdminRole } = require('../utils/userRoles');

// Ensure required columns exist in users table (auto-migrate if missing on any domain / environment)
async function ensureUsersColumns() {
  try {
    await pool.execute('ALTER TABLE users ADD COLUMN avatar_url TEXT NULL').catch(() => {});
    await pool.execute('ALTER TABLE users ADD COLUMN sub_branch_id INT NULL').catch(() => {});
    await pool.execute('ALTER TABLE users ADD COLUMN username VARCHAR(100) NULL').catch(() => {});
    await pool.execute('ALTER TABLE users ADD COLUMN company_ids TEXT NULL').catch(() => {});
    await pool.execute('ALTER TABLE users MODIFY COLUMN phone VARCHAR(100) NULL').catch(() => {});
    await pool.execute("ALTER TABLE users ADD COLUMN kyc_status ENUM('Pending', 'Processing', 'Verified', 'Rejected') DEFAULT 'Pending'").catch(() => {});
    await pool.execute('ALTER TABLE users ADD COLUMN kyc_data LONGTEXT NULL').catch(() => {});
  } catch {}
}
ensureUsersColumns();
ensureSubBranchAdminRole(pool).catch(() => {});

const COMP_ALIASES = {
  '1': 'tech',
  'tech': '1',
  '2': 'digital',
  'digital': '2',
  '3': 'saampark-ai-solutions',
  'saampark-ai-solutions': '3',
  '4': 'consultancy',
  'consultancy': '4'
};

// Helper: Resolve requesting user info from authenticated JWT token
async function resolveRequester(req) {
  if (req.user && req.user.id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, email, role_id, company_id, company_ids, branch_id, sub_branch_id FROM users WHERE id = ? AND deleted_at IS NULL',
        [req.user.id]
      );
      if (rows.length > 0) return rows[0];
    } catch {}
    return req.user;
  }
  return { role_id: 3, role_name: 'Teams' }; // default Teams
}

// Helper: Check if target company is in requester's assigned company scope
function isCompanyInScope(creator, targetComp) {
  if (!creator || creator.role_id === 1) return true; // Super Admin can access any company
  if (!targetComp || targetComp === 'all') return true;
  const targetNorm = String(targetComp || '').toLowerCase().trim();
  let allowed = [];
  if (creator.company_ids) {
    try {
      const parsed = typeof creator.company_ids === 'string' ? JSON.parse(creator.company_ids) : creator.company_ids;
      if (Array.isArray(parsed)) allowed = parsed.map(c => String(c).toLowerCase().trim());
    } catch {}
  }
  if (creator.company_id) {
    allowed.push(String(creator.company_id).toLowerCase().trim());
  }
  if (allowed.length === 0) return true;
  return allowed.some(a => a === targetNorm || COMP_ALIASES[a] === targetNorm || COMP_ALIASES[targetNorm] === a);
}

// ─── GET ALL USERS ────────────────────────────────────────────────────────────
const getAllUsers = async (req, res, next) => {
  try {
    ensureUsersColumns().catch(() => {});
    const requester = await resolveRequester(req);
    const companyId = req.query.company_id || req.query.companyId || req.companySlug || req.companyId || req.headers['x-company-id'];
    const branchId = req.query.branch_id || req.query.branchId || req.headers['x-branch-id'];
    const subBranchId = req.query.sub_branch_id || req.query.subBranchId || req.headers['x-sub-branch-id'];

    let query = `
      SELECT u.id, u.full_name, u.email, u.username, u.phone, u.department, u.status, u.permissions, u.last_login, u.created_at,
             u.company_id, u.company_ids, u.branch_id, u.sub_branch_id, u.avatar_url,
             u.kyc_status, u.kyc_data,
             r.name as role_name, r.id as role_id,
             b.name as branch_name, sb.name as sub_branch_name, c.name as company_name
      FROM users u
      LEFT JOIN roles r ON u.role_id = r.id
      LEFT JOIN branches b ON (u.branch_id = b.id OR LOWER(u.branch_id) = LOWER(b.name))
      LEFT JOIN sub_branches sb ON (u.sub_branch_id = sb.id OR LOWER(u.sub_branch_id) = LOWER(sb.name))
      LEFT JOIN companies c ON (u.company_id = c.id OR u.company_id = c.slug)
      WHERE u.deleted_at IS NULL
    `;
    const params = [];

    // Role-based scoping
    if (requester.role_id === 1) {
      // Super Admin:
      // Can switch between companies and branches
      if (companyId && companyId !== 'all') {
        query += ` AND (u.company_id = ? OR u.company_id = ? OR JSON_CONTAINS(COALESCE(u.company_ids, '[]'), JSON_QUOTE(?)) OR JSON_CONTAINS(COALESCE(u.company_ids, '[]'), JSON_QUOTE(?)))`;
        params.push(String(req.companyId || companyId), String(req.companySlug || companyId), String(req.companyId || companyId), String(req.companySlug || companyId));
      }
      if (branchId && branchId !== 'all') {
        query += ` AND (u.branch_id = ? OR b.name = ?)`;
        params.push(branchId, branchId);
      }
      if (subBranchId && subBranchId !== 'all') {
        query += ` AND (u.sub_branch_id = ? OR sb.name = ?)`;
        params.push(subBranchId, subBranchId);
      }
    } else if (requester.role_id === ROLE.SUB_BRANCH_ADMIN) {
      if (!requester.sub_branch_id) {
        return errorResponse(res, 403, 'Sub-Branch Admin account has no sub-branch assigned.');
      }
      query += ` AND (u.sub_branch_id = ? OR sb.name = ?)`;
      params.push(requester.sub_branch_id, requester.sub_branch_id);
    } else if (requester.role_id === 2 && requester.branch_id) {
      // Branch Admin: entire branch; optional navbar sub-branch narrows the list
      query += ` AND u.branch_id = ?`;
      params.push(requester.branch_id);
      if (subBranchId && subBranchId !== 'all') {
        query += ` AND (u.sub_branch_id = ? OR sb.name = ?)`;
        params.push(subBranchId, subBranchId);
      }
    } else if (requester.role_id === 2) {
      // Company Admin (no specific branch assigned):
      let compList = [];
      if (requester.company_ids) {
        try {
          const parsed = typeof requester.company_ids === 'string' ? JSON.parse(requester.company_ids) : requester.company_ids;
          if (Array.isArray(parsed)) compList = parsed;
        } catch {}
      }
      if (requester.company_id && !compList.includes(requester.company_id)) {
        compList.push(requester.company_id);
      }
      if (compList.length === 0) compList = ['tech'];

      const targetComp = (companyId && companyId !== 'all') ? companyId : null;
      if (targetComp) {
        // Enforce that targetComp belongs to Admin's assigned companies
        const isAllowed = compList.some(c => 
          String(c).toLowerCase().trim() === String(targetComp).toLowerCase().trim() ||
          (req.companyId && String(c).toLowerCase().trim() === String(req.companyId).toLowerCase().trim()) ||
          (req.companySlug && String(c).toLowerCase().trim() === String(req.companySlug).toLowerCase().trim())
        );
        if (!isAllowed) {
          return errorResponse(res, 403, 'Access denied: You can only view users in your assigned company.');
        }
        query += ` AND (u.company_id = ? OR u.company_id = ? OR JSON_CONTAINS(COALESCE(u.company_ids, '[]'), JSON_QUOTE(?)) OR JSON_CONTAINS(COALESCE(u.company_ids, '[]'), JSON_QUOTE(?)))`;
        params.push(String(req.companyId || targetComp), String(req.companySlug || targetComp), String(req.companyId || targetComp), String(req.companySlug || targetComp));
      } else {
        const compPlaceholders = compList.map(() => '?').join(', ');
        query += ` AND (u.company_id IN (${compPlaceholders}))`;
        params.push(...compList.map(String));
      }

      if (branchId && branchId !== 'all') {
        query += ` AND u.branch_id = ?`;
        params.push(branchId);
      }
      if (subBranchId && subBranchId !== 'all') {
        query += ` AND u.sub_branch_id = ?`;
        params.push(subBranchId);
      }
    } else {
      // Teams / Clients: Strictly locked to their assigned company & branch
      const userCompany = requester.company_id || 'tech';
      query += ` AND (u.company_id = ? OR u.company_id = ?)`;
      params.push(String(userCompany), String(req.companySlug || userCompany));

      const effectiveBranch = requester.branch_id;
      if (effectiveBranch) {
        query += ` AND u.branch_id = ?`;
        params.push(effectiveBranch);
      }
    }

    query += ` ORDER BY u.id DESC`;
    let users = [];
    try {
      const [rows] = await pool.execute(query, params);
      users = rows;
    } catch (qErr) {
      if (qErr.code === 'ER_BAD_FIELD_ERROR' && (qErr.message.includes('username') || qErr.sqlMessage?.includes('username'))) {
        const fallbackQuery = query.replace('u.username,', 'NULL as username,');
        const [rows] = await pool.execute(fallbackQuery, params);
        users = rows;
      } else {
        throw qErr;
      }
    }
    const mappedUsers = (users || []).map(u => ({
      ...u,
      name: u.full_name || u.name || u.username || u.email || 'User',
      role: u.role_name || u.role || 'Teams'
    }));
    return successResponse(res, 200, 'Users fetched successfully', mappedUsers);
  } catch (error) {
    next(error);
  }
};

// ─── GET USER BY ID ───────────────────────────────────────────────────────────
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let users = [];
    try {
      const [rows] = await pool.execute(
        `SELECT u.id, u.full_name, u.email, u.username, u.phone, u.department, u.status, u.permissions, u.company_id, u.company_ids, u.branch_id, u.sub_branch_id, u.avatar_url,
                u.kyc_status, u.kyc_data,
                r.name as role_name, r.id as role_id,
                b.name as branch_name, sb.name as sub_branch_name, c.name as company_name
         FROM users u
         LEFT JOIN roles r ON u.role_id = r.id
         LEFT JOIN branches b ON (u.branch_id = b.id OR LOWER(u.branch_id) = LOWER(b.name))
         LEFT JOIN sub_branches sb ON (u.sub_branch_id = sb.id OR LOWER(u.sub_branch_id) = LOWER(sb.name))
         LEFT JOIN companies c ON (u.company_id = c.id OR u.company_id = c.slug)
         WHERE (u.id = ? OR u.email = ?) AND u.deleted_at IS NULL`,
        [id, id]
      );
      users = rows;
    } catch (qErr) {
      if (qErr.code === 'ER_BAD_FIELD_ERROR' && (qErr.message.includes('username') || qErr.sqlMessage?.includes('username'))) {
        const [rows] = await pool.execute(
          `SELECT u.id, u.full_name, u.email, NULL as username, u.phone, u.department, u.status, u.permissions, u.company_id, u.company_ids, u.branch_id, u.sub_branch_id, u.avatar_url,
                  u.kyc_status, u.kyc_data,
                  r.name as role_name, r.id as role_id,
                  b.name as branch_name, sb.name as sub_branch_name, c.name as company_name
           FROM users u
           LEFT JOIN roles r ON u.role_id = r.id
           LEFT JOIN branches b ON (u.branch_id = b.id OR LOWER(u.branch_id) = LOWER(b.name))
           LEFT JOIN sub_branches sb ON (u.sub_branch_id = sb.id OR LOWER(u.sub_branch_id) = LOWER(sb.name))
           LEFT JOIN companies c ON (u.company_id = c.id OR u.company_id = c.slug)
           WHERE (u.id = ? OR u.email = ?) AND u.deleted_at IS NULL`,
          [id, id]
        );
        users = rows;
      } else {
        throw qErr;
      }
    }

    if (users.length === 0) {
      return errorResponse(res, 404, 'User not found.');
    }

    return successResponse(res, 200, 'User details fetched', users[0]);
  } catch (error) {
    next(error);
  }
};

// ─── UPDATE USER ──────────────────────────────────────────────────────────────
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { 
      full_name, name, email, username, password, phone, role_id, status, 
      permissions, department, company_id, company_ids, companyIds, 
      branch_id, branchId, sub_branch_id, subBranchId,
      avatar_url, avatar, avatarUrl 
    } = req.body;

    const requester = await resolveRequester(req);

    const displayName = full_name || name || null;
    const phoneVal = phone !== undefined ? (phone || null) : null;
    const statusVal = status || null;
    const avatarVal = avatar_url || avatar || avatarUrl || null;
    const usernameVal = username !== undefined ? (username ? username.toLowerCase().trim() : null) : undefined;
    const branchIdVal = branch_id !== undefined ? (branch_id || null) : (branchId !== undefined ? (branchId || null) : undefined);
    const subBranchIdVal = sub_branch_id !== undefined ? (sub_branch_id || null) : (subBranchId !== undefined ? (subBranchId || null) : undefined);
    
    let roleIdVal = role_id ? parseInt(role_id, 10) : null;
    if (!roleIdVal && req.body.role) {
      roleIdVal = roleIdFromBody(req.body.role, null);
    }

    const newEmailVal = email ? email.toLowerCase().trim() : null;
    const oldEmailVal = (req.body.old_email || req.body.oldEmail || '').toLowerCase().trim();
    const targetEmail = (oldEmailVal || newEmailVal || id || '').toLowerCase().trim();

    // 🛡️ PRIMARY ROOT SUPER ADMIN PROTECTION:
    // saampark.official@gmail.com must ALWAYS remain Super Admin (role_id: 1)
    // No one can demote or change this master account's role.
    const isNumericId = !isNaN(parseInt(id, 10)) && !String(id).startsWith('usr_');
    let isRootSuperAccount = 
      targetEmail === 'saampark.official@gmail.com' || 
      newEmailVal === 'saampark.official@gmail.com' ||
      oldEmailVal === 'saampark.official@gmail.com';

    if (!isRootSuperAccount) {
      try {
        const [existingRows] = await pool.execute(
          'SELECT email FROM users WHERE id = ? OR email = ?',
          [isNumericId ? parseInt(id, 10) : 0, targetEmail]
        );
        if (existingRows.length > 0 && (existingRows[0].email || '').toLowerCase().trim() === 'saampark.official@gmail.com') {
          isRootSuperAccount = true;
        }
      } catch {}
    }

    if (isRootSuperAccount) {
      roleIdVal = 1; // Unconditionally keep as Super Admin
    }

    // RBAC Hierarchy Enforcement:
    // Only a Super Admin can promote/assign Super Admin (1) or Admin (2)
    if (roleIdVal === ROLE.SUPER_ADMIN || roleIdVal === ROLE.ADMIN) {
      if (requester.role_id !== ROLE.SUPER_ADMIN && !isRootSuperAccount) {
        return errorResponse(res, 403, 'Access denied: Only a Super Admin can create or change a user role to Super Admin or Admin.');
      }
    }
    if (roleIdVal === ROLE.SUB_BRANCH_ADMIN) {
      if (requester.role_id !== ROLE.SUPER_ADMIN && !(requester.role_id === ROLE.ADMIN && requester.branch_id)) {
        return errorResponse(res, 403, 'Access denied: Only Super Admin or Branch Admin can assign Sub-Branch Admin.');
      }
    }
    if (requester.role_id === ROLE.SUB_BRANCH_ADMIN) {
      return errorResponse(res, 403, 'Access denied: Sub-Branch Admins cannot modify other user accounts.');
    }

    // Company Scoping for Admin:
    if (requester.role_id === 2 && company_id) {
      if (!isCompanyInScope(requester, company_id)) {
        return errorResponse(res, 403, 'Access denied: Admins cannot assign users outside their assigned company.');
      }
    }

    // Branch Scoping for Branch Admin:
    if (requester.role_id === 2 && requester.branch_id && branchIdVal !== undefined) {
      if (branchIdVal && String(branchIdVal) !== String(requester.branch_id)) {
        return errorResponse(res, 403, 'Access denied: Branch Admins can only assign users to their assigned branch.');
      }
    }

    // Multi-company serialization
    const compList = company_ids || companyIds || (company_id ? [company_id] : null);
    const compIdsStr = Array.isArray(compList) ? JSON.stringify(compList) : (typeof compList === 'string' ? compList : null);

    // Build dynamic SET clause
    const setClauses = [];
    const params = [];

    if (displayName !== null) { setClauses.push('full_name = ?'); params.push(displayName); }
    if (newEmailVal) { setClauses.push('email = ?'); params.push(newEmailVal); }
    if (usernameVal !== undefined) { setClauses.push('username = ?'); params.push(usernameVal); }
    if (phoneVal !== null || phone === '') { setClauses.push('phone = ?'); params.push(phoneVal); }
    if (statusVal) { setClauses.push('status = ?'); params.push(statusVal); }
    if (roleIdVal) { setClauses.push('role_id = ?'); params.push(roleIdVal); }
    if (company_id) { setClauses.push('company_id = ?'); params.push(company_id); }
    if (compIdsStr) { setClauses.push('company_ids = ?'); params.push(compIdsStr); }
    if (branchIdVal !== undefined) { setClauses.push('branch_id = ?'); params.push(branchIdVal); }
    if (subBranchIdVal !== undefined) { setClauses.push('sub_branch_id = ?'); params.push(subBranchIdVal); }
    if (department !== undefined) { setClauses.push('department = ?'); params.push(department || null); }
    if (avatarVal !== null) { setClauses.push('avatar_url = ?'); params.push(avatarVal); }
    
    // KYC Fields
    const kycStatusVal = req.body.kyc_status || req.body.kycStatus;
    if (kycStatusVal !== undefined && kycStatusVal !== null) {
      setClauses.push('kyc_status = ?');
      params.push(kycStatusVal);
    }
    const kycDataVal = req.body.kyc_data || req.body.kycData;
    if (kycDataVal !== undefined && kycDataVal !== null) {
      const kycStr = typeof kycDataVal === 'string' ? kycDataVal : JSON.stringify(kycDataVal);
      setClauses.push('kyc_data = ?');
      params.push(kycStr);
    }

    if (permissions !== undefined && permissions !== null) {
      const permStr = typeof permissions === 'string' ? permissions : JSON.stringify(permissions);
      setClauses.push('permissions = ?');
      params.push(permStr);
    }
    if (password && typeof password === 'string' && password.trim().length >= 6) {
      const { hashPassword } = require('../utils/passwordHash');
      const hashedPassword = await hashPassword(password.trim());
      setClauses.push('password_hash = ?');
      params.push(hashedPassword);
    }

    if (setClauses.length === 0) {
      return successResponse(res, 200, 'No changes to update.');
    }

    setClauses.push('updated_at = NOW()');
    const isNumericTargetId = !isNaN(parseInt(id, 10)) && Number(id) > 0;
    
    try {
      if (isNumericTargetId) {
        params.push(parseInt(id, 10));
        await pool.execute(
          `UPDATE users SET ${setClauses.join(', ')} WHERE id = ?`,
          params
        );
      } else {
        params.push(targetEmail || id);
        await pool.execute(
          `UPDATE users SET ${setClauses.join(', ')} WHERE email = ?`,
          params
        );
      }
    } catch (updErr) {
      if (updErr.code === 'ER_BAD_FIELD_ERROR' && (updErr.message.includes('username') || updErr.sqlMessage?.includes('username'))) {
        const fallbackSetClauses = setClauses.filter(c => !c.startsWith('username ='));
        const usernameIdx = setClauses.findIndex(c => c.startsWith('username ='));
        const fallbackParams = [...params];
        if (usernameIdx >= 0) fallbackParams.splice(usernameIdx, 1);
        if (isNumericTargetId) {
          await pool.execute(
            `UPDATE users SET ${fallbackSetClauses.join(', ')} WHERE id = ? OR email = ? OR email = ?`,
            fallbackParams
          );
        } else {
          await pool.execute(
            `UPDATE users SET ${fallbackSetClauses.join(', ')} WHERE email = ? OR email = ?`,
            fallbackParams
          );
        }
      } else {
        throw updErr;
      }
    }

    return successResponse(res, 200, 'User updated successfully');
  } catch (error) {
    next(error);
  }
};

// ─── TOGGLE USER STATUS ────────────────────────────────────────────────────────
const toggleUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isNum = !isNaN(Number(id)) && Number(id) > 0;
    let users = [];

    if (isNum) {
      [users] = await pool.execute('SELECT id, email, role_id, status FROM users WHERE id = ? AND deleted_at IS NULL', [Number(id)]);
    }
    if (!users.length) {
      [users] = await pool.execute(
        'SELECT id, email, role_id, status FROM users WHERE (email = ? OR (id = 4 AND ? = "usr_root_super_admin")) AND deleted_at IS NULL',
        [id, id]
      );
    }
    if (!users.length) return errorResponse(res, 404, 'User not found.');

    const targetUser = users[0];
    const isSuper = targetUser.role_id === 1 || (targetUser.email && targetUser.email.toLowerCase().trim() === 'saampark.official@gmail.com');
    
    // Super Admin accounts are permanently Active and cannot be deactivated
    if (isSuper) {
      return errorResponse(res, 400, 'Super Admin accounts are permanently active and cannot be deactivated.');
    }

    let newStatus = targetUser.status === 'active' ? 'inactive' : 'active';
    await pool.execute('UPDATE users SET status = ?, updated_at = NOW() WHERE id = ?', [newStatus, targetUser.id]);

    return successResponse(res, 200, `User ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`, { status: newStatus });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE USER (SOFT DELETE) ─────────────────────────────────────────────────
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const targetEmail = (req.query?.email || req.body?.email || (String(id).includes('@') ? id : '')).toLowerCase().trim();
    const idLower = String(id).toLowerCase().trim();
    let emailNorm = targetEmail;
    let dbId = isNaN(Number(id)) ? null : parseInt(id, 10);

    // Look up user by ID or email
    const [targetUsers] = await pool.execute(
      'SELECT id, role_id, email FROM users WHERE id = ? OR LOWER(email) = ? OR LOWER(email) = ?',
      [dbId || 0, idLower, emailNorm || idLower]
    );

    if (targetUsers.length > 0) {
      emailNorm = targetUsers[0].email.toLowerCase().trim();
      dbId = targetUsers[0].id;
      if (emailNorm === 'saampark.official@gmail.com') {
        return errorResponse(res, 403, 'Primary Root Super Admin account cannot be deleted.');
      }
      if (targetUsers[0].role_id === 1) {
        return errorResponse(res, 403, 'Super Admin accounts cannot be deleted.');
      }
    }

    // Insert into deleted_items
    if (idLower) await pool.execute('INSERT IGNORE INTO deleted_items (item_id, module_name) VALUES (?, "users")', [idLower]);
    if (emailNorm) await pool.execute('INSERT IGNORE INTO deleted_items (item_id, module_name) VALUES (?, "users")', [emailNorm]);
    if (dbId) await pool.execute('INSERT IGNORE INTO deleted_items (item_id, module_name) VALUES (?, "users")', [String(dbId)]);

    // Soft delete: set deleted_at and deactivate
    await pool.execute(
      'UPDATE users SET deleted_at = NOW(), status = "inactive" WHERE id = ? OR LOWER(email) = ? OR LOWER(email) = ?',
      [dbId || 0, idLower, emailNorm || idLower]
    );

    return successResponse(res, 200, 'User removed successfully');
  } catch (error) {
    next(error);
  }
};

// ─── CREATE USER (ADMIN / SUPER ADMIN CREATED) ─────────────────────────────────
const createUser = async (req, res, next) => {
  try {
    const { 
      full_name, name, email, username, password, phone, 
      role_id, role, company_id, company_ids, companyIds, companyName, 
      branch_id, branchId, sub_branch_id, subBranchId,
      department, permissions 
    } = req.body;
    const displayName = full_name || name;

    if (!displayName || !email || !password) {
      return errorResponse(res, 400, 'Name, email and password are required.');
    }

    const normEmail = email.toLowerCase().trim();
    const normUsername = username ? username.toLowerCase().trim() : null;

    // Check existing users (including soft-deleted)
    const [existing] = await pool.execute('SELECT id, deleted_at FROM users WHERE email = ?', [normEmail]);

    // Map role string to ID if needed
    let targetRoleId = roleIdFromBody(role, role_id);

    const requester = await resolveRequester(req);

    // RBAC Hierarchy Enforcement:
    // Only Super Admin (1) can create or assign Super Admin accounts (1).
    // Admin (2) can create Admins (for their branch/company), Teams (3), and Clients (4).
    if (targetRoleId === ROLE.SUPER_ADMIN) {
      if (requester.role_id !== ROLE.SUPER_ADMIN) {
        return errorResponse(res, 403, 'Access denied: Only a Super Admin can create or assign Super Admin accounts.');
      }
    }
    if (targetRoleId === ROLE.ADMIN) {
      if (requester.role_id !== ROLE.SUPER_ADMIN) {
        return errorResponse(res, 403, 'Access denied: Only a Super Admin can create or assign Branch/Company Admin accounts.');
      }
    }
    if (targetRoleId === ROLE.SUB_BRANCH_ADMIN) {
      if (requester.role_id !== ROLE.SUPER_ADMIN && !(requester.role_id === ROLE.ADMIN && requester.branch_id)) {
        return errorResponse(res, 403, 'Access denied: Only Super Admin or Branch Admin can assign Sub-Branch Admin.');
      }
    }

    // Company Scoping for Admin:
    // Admin can ONLY create users in their assigned company scope
    let targetComp = company_id || (company_ids && company_ids[0]) || (companyIds && companyIds[0]) || null;
    if (requester.role_id === 2) {
      if (!targetComp || targetComp === 'all') {
        targetComp = requester.company_id || 'tech';
      }
      if (!isCompanyInScope(requester, targetComp)) {
        return errorResponse(res, 403, 'Access denied: Admins can only add users to their assigned company.');
      }
    } else if (!targetComp) {
      targetComp = 'tech';
    }

    // Branch Scoping for Branch Admin:
    // If Admin is a Branch Admin, user must be assigned to that branch
    let effectiveBranchId = branch_id || branchId || null;
    let effectiveSubBranchId = sub_branch_id || subBranchId || null;
    if (requester.role_id === 2 && requester.branch_id) {
      if (effectiveBranchId && String(effectiveBranchId) !== String(requester.branch_id)) {
        return errorResponse(res, 403, 'Access denied: Branch Admins can only assign users to their assigned branch.');
      }
      effectiveBranchId = requester.branch_id;
    }

    if (requester.role_id === ROLE.SUB_BRANCH_ADMIN) {
      if (targetRoleId !== ROLE.TEAMS && targetRoleId !== ROLE.CLIENTS) {
        return errorResponse(res, 403, 'Access denied: Sub-Branch Admins can only add Team or Client users.');
      }
      effectiveBranchId = requester.branch_id || effectiveBranchId;
      effectiveSubBranchId = requester.sub_branch_id;
    }

    if (targetRoleId === ROLE.SUB_BRANCH_ADMIN && !effectiveSubBranchId) {
      return errorResponse(res, 400, 'Sub-Branch Admin must have a sub_branch_id assigned.');
    }

    const { hashPassword } = require('../utils/passwordHash');
    const hashedPassword = await hashPassword(password);
    const safePhone = phone ? String(phone).slice(0, 50) : null;

    const roleName = roleNameFromId(targetRoleId);
    const permStr = permissions ? (typeof permissions === 'string' ? permissions : JSON.stringify(permissions)) : null;

    // Multi-company handling
    const compList = company_ids || companyIds || [targetComp];
    const parsedCompList = Array.isArray(compList) ? compList : [compList];
    const compVal = parsedCompList[0] || targetComp || 'tech';
    const compIdsStr = JSON.stringify(parsedCompList);

    let userId = null;
    const isExisting = Array.isArray(existing) && existing.length > 0;

    if (isExisting) {
      // Update existing or reactivate soft deleted account
      userId = existing[0].id;
      try {
        await pool.execute(
          `UPDATE users 
           SET full_name = ?, username = COALESCE(?, username), password_hash = ?, phone = ?, department = ?, 
               company_id = ?, company_ids = ?, branch_id = ?, sub_branch_id = ?, role_id = ?, permissions = ?, 
               is_verified = 1, status = 'active', deleted_at = NULL, updated_at = NOW() 
           WHERE id = ?`,
          [displayName, normUsername, hashedPassword, safePhone, department || null, 
           compVal, compIdsStr, effectiveBranchId || null, effectiveSubBranchId || null, targetRoleId, permStr, userId]
        );
      } catch (updErr) {
        if (updErr.code === 'ER_BAD_FIELD_ERROR' && (updErr.message.includes('username') || updErr.sqlMessage?.includes('username'))) {
          await pool.execute(
            `UPDATE users 
             SET full_name = ?, password_hash = ?, phone = ?, department = ?, 
                 company_id = ?, company_ids = ?, branch_id = ?, sub_branch_id = ?, role_id = ?, permissions = ?, 
                 is_verified = 1, status = 'active', deleted_at = NULL, updated_at = NOW() 
             WHERE id = ?`,
            [displayName, hashedPassword, safePhone, department || null, 
             compVal, compIdsStr, effectiveBranchId || null, effectiveSubBranchId || null, targetRoleId, permStr, userId]
          );
        } else {
          throw updErr;
        }
      }
      // Remove from deleted_items tracking
      await pool.execute('DELETE FROM deleted_items WHERE (item_id = ? OR item_id = ?) AND module_name = "users"', [normEmail, String(userId)]).catch(() => {});
    } else {
      try {
        const [result] = await pool.execute(
          `INSERT INTO users 
           (role_id, full_name, email, username, password_hash, phone, department, company_id, company_ids, branch_id, sub_branch_id, permissions, is_verified, status) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
          [targetRoleId, displayName, normEmail, normUsername, hashedPassword, safePhone, department || null, 
           compVal, compIdsStr, effectiveBranchId || null, effectiveSubBranchId || null, permStr, 'active']
        );
        userId = result.insertId;
      } catch (insErr) {
        if (insErr.code === 'ER_BAD_FIELD_ERROR' && (insErr.message.includes('username') || insErr.sqlMessage?.includes('username'))) {
          const [result] = await pool.execute(
            `INSERT INTO users 
             (role_id, full_name, email, password_hash, phone, department, company_id, company_ids, branch_id, sub_branch_id, permissions, is_verified, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
            [targetRoleId, displayName, normEmail, hashedPassword, safePhone, department || null, 
             compVal, compIdsStr, effectiveBranchId || null, effectiveSubBranchId || null, permStr, 'active']
          );
          userId = result.insertId;
        } else {
          throw insErr;
        }
      }
    }

    // Resolve branch and sub-branch names
    let branchName = req.body.branch_name || req.body.branchName || undefined;
    let subBranchName = req.body.sub_branch_name || req.body.subBranchName || undefined;
    if (effectiveBranchId && !branchName) {
      try {
        const [bRows] = await pool.execute('SELECT name FROM branches WHERE id = ? OR LOWER(name) = LOWER(?)', [effectiveBranchId, effectiveBranchId]);
        if (bRows.length > 0) branchName = bRows[0].name;
      } catch {}
    }
    if (effectiveSubBranchId && !subBranchName) {
      try {
        const [sbRows] = await pool.execute('SELECT name FROM sub_branches WHERE id = ? OR LOWER(name) = LOWER(?)', [effectiveSubBranchId, effectiveSubBranchId]);
        if (sbRows.length > 0) subBranchName = sbRows[0].name;
      } catch {}
    }

    // Outer-scoped newUserItem so it is ALWAYS available in response
    const newUserItem = {
      id: String(userId),
      name: displayName,
      email: normEmail,
      username: normUsername || undefined,
      role: roleName,
      companyId: compVal,
      companyIds: parsedCompList,
      companyName: companyName || (compVal === 'digital' ? 'SAAMPARK Digital Marketing' : 'SAAMPARK Technology'),
      branchId: effectiveBranchId || undefined,
      branchName: branchName || undefined,
      subBranchId: effectiveSubBranchId || undefined,
      subBranchName: subBranchName || undefined,
      status: 'Active',
      department: department || 'General',
      phone: phone || '',
      lastLogin: 'Just created',
      joinedDate: new Date().toISOString().split('T')[0],
      permissions: permissions || null,
      allowedModules: permissions?.allowedModules,
    };

    // Send Welcome Email with credentials ONLY for newly registered accounts (never for existing users)
    const compName = companyName || (compVal === 'digital' ? 'SAAMPARK Digital Marketing' : 'SAAMPARK Technology');
    let emailSent = false;
    if (!isExisting) {
      try {
        const { sendAdminCreatedAccountEmail } = require('../utils/emailService');
        await sendAdminCreatedAccountEmail(normEmail, displayName, roleName, compName, password, compVal);
        emailSent = true;
        console.log(`Welcome credentials email sent successfully to new user ${normEmail}`);
      } catch (emailErr) {
        console.warn('Welcome email warning:', emailErr.message);
      }
    } else {
      console.log(`User ${normEmail} already exists. Skipping credentials email dispatch.`);
    }

    return successResponse(res, 201, `User account saved successfully${emailSent ? ' and welcome credentials email sent!' : ' (email sending queued).'}`, { id: userId, user: newUserItem });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers, getUserById, updateUser, toggleUserStatus, deleteUser, createUser };
