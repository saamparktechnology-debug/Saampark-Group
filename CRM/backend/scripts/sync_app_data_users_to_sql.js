/**
 * One-time: import users that exist in app_data but not in SQL `users` (by email).
 * Does NOT write app_data. Safe to re-run (skips emails that already have active SQL row).
 *
 * Usage: node scripts/sync_app_data_users_to_sql.js
 */
const pool = require('../src/config/db');
const { hashPassword } = require('../src/utils/passwordHash');

function roleToId(role) {
  const r = String(role || '').toLowerCase();
  if (r.includes('super')) return 1;
  if (r.includes('admin')) return 2;
  if (r.includes('client')) return 4;
  return 3;
}

async function loadAppDataUsers() {
  const [keys] = await pool.execute(
    "SELECT module_key FROM app_data WHERE module_key = 'users' OR module_key LIKE 'users_%'"
  );
  const byEmail = new Map();
  const keyOrder = ['users', 'users_tech', 'users_consultancy', 'users_digital', 'users_1', 'users_2'];
  const sorted = keys
    .map((k) => k.module_key)
    .sort((a, b) => {
      const ia = keyOrder.indexOf(a);
      const ib = keyOrder.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

  for (const moduleKey of sorted) {
    const [rows] = await pool.execute('SELECT data_json FROM app_data WHERE module_key = ?', [moduleKey]);
    let arr = [];
    try {
      arr = JSON.parse(rows[0]?.data_json || '[]');
    } catch {
      arr = [];
    }
    if (!Array.isArray(arr)) continue;
    for (const u of arr) {
      if (!u?.email) continue;
      const e = String(u.email).toLowerCase().trim();
      if (!e) continue;
      const prev = byEmail.get(e);
      if (!prev || (u.name && !prev.name)) {
        byEmail.set(e, { ...prev, ...u, email: e });
      }
    }
  }
  return byEmail;
}

async function main() {
  const appUsers = await loadAppDataUsers();
  const [sqlRows] = await pool.execute('SELECT id, email, deleted_at FROM users');
  const sqlByEmail = new Map();
  for (const row of sqlRows) {
    const e = String(row.email || '').toLowerCase().trim();
    if (e) sqlByEmail.set(e, row);
  }

  let inserted = 0;
  let reactivated = 0;
  let skipped = 0;

  for (const [email, u] of appUsers) {
    const existing = sqlByEmail.get(email);
    if (existing && !existing.deleted_at) {
      skipped++;
      continue;
    }

    const displayName = (u.name || u.full_name || email).trim();
    const roleId = roleToId(u.role);
    const plainPassword =
      (u.password && String(u.password).trim().length >= 6)
        ? String(u.password).trim()
        : roleId === 4
          ? 'Client@123'
          : 'Password123';
    const hashedPassword = await hashPassword(plainPassword);
    const companyId = u.companyId || u.company_id || (Array.isArray(u.companyIds) ? u.companyIds[0] : null) || 'tech';
    const companyIds = Array.isArray(u.companyIds) ? u.companyIds : u.company_ids || [companyId];
    const compIdsStr = typeof companyIds === 'string' ? companyIds : JSON.stringify(companyIds);
    const branchId = u.branchId || u.branch_id || null;
    const subBranchId = u.subBranchId || u.sub_branch_id || null;
    const department = u.department || (roleId === 4 ? 'Client Portal' : 'General');
    const phone = u.phone || null;
    const status = String(u.status || 'Active').toLowerCase() === 'inactive' ? 'inactive' : 'active';
    const kycStatus = u.kycStatus || u.kyc_status || 'Pending';
    const kycData = u.kycData || u.kyc_data;
    const kycStr = kycData ? (typeof kycData === 'string' ? kycData : JSON.stringify(kycData)) : null;
    const perms = u.permissions;
    const permStr = perms ? (typeof perms === 'string' ? perms : JSON.stringify(perms)) : null;
    const externalId = u.id ? String(u.id) : null;

    if (existing && existing.deleted_at) {
      await pool.execute(
        `UPDATE users SET
           full_name = ?, password_hash = ?, phone = ?, department = ?,
           company_id = ?, company_ids = ?, branch_id = ?, sub_branch_id = ?,
           role_id = ?, permissions = ?, kyc_status = ?, kyc_data = ?,
           status = ?, is_verified = 1, deleted_at = NULL, updated_at = NOW()
         WHERE id = ?`,
        [
          displayName,
          hashedPassword,
          phone,
          department,
          companyId,
          compIdsStr,
          branchId,
          subBranchId,
          roleId,
          permStr,
          kycStatus,
          kycStr,
          status,
          existing.id,
        ]
      ).catch(async () => {
        await pool.execute(
          `UPDATE users SET
             full_name = ?, password_hash = ?, phone = ?, department = ?,
             company_id = ?, company_ids = ?, branch_id = ?,
             role_id = ?, status = ?, deleted_at = NULL, updated_at = NOW()
           WHERE id = ?`,
          [displayName, hashedPassword, phone, department, companyId, compIdsStr, branchId, roleId, status, existing.id]
        );
      });
      reactivated++;
      console.log('REACTIVATED:', email, 'id', existing.id);
      continue;
    }

    try {
      const [result] = await pool.execute(
        `INSERT INTO users
         (role_id, full_name, email, username, password_hash, phone, department,
          company_id, company_ids, branch_id, sub_branch_id, permissions, kyc_status, kyc_data,
          is_verified, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
        [
          roleId,
          displayName,
          email,
          externalId && externalId.length <= 100 ? externalId : null,
          hashedPassword,
          phone,
          department,
          companyId,
          compIdsStr,
          branchId,
          subBranchId,
          permStr,
          kycStatus,
          kycStr,
          status,
        ]
      );
      inserted++;
      console.log('INSERTED:', email, 'sql id', result.insertId, '| json id', externalId);
    } catch (insErr) {
      if (insErr.code === 'ER_DUP_ENTRY') {
        skipped++;
        console.log('SKIP dup:', email);
      } else if (insErr.code === 'ER_BAD_FIELD_ERROR') {
        const [result] = await pool.execute(
          `INSERT INTO users
           (role_id, full_name, email, password_hash, phone, department,
            company_id, company_ids, branch_id, sub_branch_id, permissions, is_verified, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
          [
            roleId,
            displayName,
            email,
            hashedPassword,
            phone,
            department,
            companyId,
            compIdsStr,
            branchId,
            subBranchId,
            permStr,
            status,
          ]
        );
        inserted++;
        console.log('INSERTED (minimal cols):', email, 'id', result.insertId);
      } else {
        console.error('FAIL', email, insErr.message);
      }
    }
  }

  console.log('\nDone. inserted:', inserted, 'reactivated:', reactivated, 'skipped (active exists):', skipped);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});