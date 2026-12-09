/**
 * Demo: branch + sub-branch + Sub-Branch Admin user for access QA.
 * Run: node backend/scripts/seed_demo_subbranch_user.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
const branchModel = require("../src/models/branchModel");
const subBranchModel = require("../src/models/subBranchModel");
const { hashPassword } = require("../src/utils/passwordHash");
const { ensureSubBranchAdminRole, ROLE } = require("../src/utils/userRoles");

const DEMO = {
  branchCode: "DEMO-BR-QA",
  branchName: "Demo Branch QA",
  subCode: "DEMO-SB-QA",
  subName: "Demo Sub-Branch QA",
  userEmail: "demo.subbranch.admin@saampark.test",
  userName: "Demo Sub-Branch Admin",
  password: "Password123",
  companySlug: "tech",
};

async function main() {
  await ensureSubBranchAdminRole(pool);

  const companyId = 1;

  await pool
    .execute("DELETE FROM branches WHERE (code = ? OR name = ?) AND (id IS NULL OR id = '')", [
      DEMO.branchCode,
      DEMO.branchName,
    ])
    .catch(() => {});

  let branchId;
  const [existingBr] = await pool.execute(
    "SELECT id FROM branches WHERE code = ? OR name = ? LIMIT 1",
    [DEMO.branchCode, DEMO.branchName]
  );
  if (existingBr?.length && existingBr[0].id) {
    branchId = existingBr[0].id;
    console.log("Using existing branch id:", branchId);
  } else {
    branchId = await branchModel.create({
      company_id: companyId,
      name: DEMO.branchName,
      code: DEMO.branchCode,
      city: "Kolkata",
      is_active: 1,
      status: "active",
    });
    console.log("Created branch id:", branchId);
  }

  let subBranchId;
  const [existingSb] = await pool.execute(
    "SELECT id FROM sub_branches WHERE code = ? OR name = ? LIMIT 1",
    [DEMO.subCode, DEMO.subName]
  ).catch(() => [[]]);
  if (existingSb?.length && existingSb[0].id) {
    subBranchId = existingSb[0].id;
    console.log("Using existing sub-branch id:", subBranchId);
  } else {
    subBranchId = await subBranchModel.create({
      branch_id: branchId,
      company_id: companyId,
      name: DEMO.subName,
      code: DEMO.subCode,
      city: "Kolkata",
      status: "active",
    });
    console.log("Created sub-branch id:", subBranchId);
  }

  const hash = await hashPassword(DEMO.password);
  const branchIdStr = String(branchId);
  const subBranchIdStr = String(subBranchId);

  const [existingUser] = await pool.execute(
    "SELECT id, email FROM users WHERE email = ?",
    [DEMO.userEmail]
  );

  if (existingUser?.length) {
    await pool.execute(
      `UPDATE users SET full_name = ?, role_id = ?, company_id = ?, branch_id = ?, sub_branch_id = ?,
       password_hash = ?, status = 'active', deleted_at = NULL, updated_at = NOW() WHERE email = ?`,
      [
        DEMO.userName,
        ROLE.SUB_BRANCH_ADMIN,
        DEMO.companySlug,
        branchIdStr,
        subBranchIdStr,
        hash,
        DEMO.userEmail,
      ]
    );
    console.log("Updated user:", DEMO.userEmail, "id:", existingUser[0].id);
  } else {
    const [ins] = await pool.execute(
      `INSERT INTO users (role_id, full_name, email, username, password_hash, company_id, branch_id, sub_branch_id, department, status, is_verified, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Demo', 'active', 1, NOW(), NOW())`,
      [
        ROLE.SUB_BRANCH_ADMIN,
        DEMO.userName,
        DEMO.userEmail,
        "demo.subbranch.admin",
        hash,
        DEMO.companySlug,
        branchIdStr,
        subBranchIdStr,
      ]
    );
    console.log("Created user id:", ins.insertId);
  }

  console.log("\n--- Login credentials ---");
  console.log("Email:", DEMO.userEmail);
  console.log("Password:", DEMO.password);
  console.log("Branch:", DEMO.branchName, "(" + branchId + ")");
  console.log("Sub-Branch:", DEMO.subName, "(" + subBranchId + ")");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});