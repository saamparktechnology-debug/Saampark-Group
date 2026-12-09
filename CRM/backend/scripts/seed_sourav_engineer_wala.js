/**
 * Demo: Sourav Engineer Wala Pvt Ltd + branch + sub-branch.
 * Run: node backend/scripts/seed_sourav_engineer_wala.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
const branchModel = require("../src/models/branchModel");
const subBranchModel = require("../src/models/subBranchModel");

const SEED = {
  companyName: "SOURAV ENGINEER WALA PRIVATE LIMITED",
  companySlug: "sourav-engineer-wala",
  brandName: "SOURAV ENGINEER WALA",
  divisionName: "PRIVATE LIMITED",
  industry: "Engineering",
  city: "Kolkata",
  branchName: "Sourav HQ Branch",
  branchCode: "SEW-HQ",
  subName: "Sourav Workshop Sub-Branch",
  subCode: "SEW-WS-01",
};

async function upsertCompany() {
  const [bySlug] = await pool.execute(
    "SELECT id, slug, name FROM companies WHERE slug = ? LIMIT 1",
    [SEED.companySlug]
  );
  if (bySlug?.length) {
    await pool.execute(
      `UPDATE companies SET name = ?, brand_name = ?, division_name = ?, industry = ?, status = 'active', updated_at = NOW()
       WHERE id = ?`,
      [SEED.companyName, SEED.brandName, SEED.divisionName, SEED.industry, bySlug[0].id]
    );
    console.log("Using existing company id:", bySlug[0].id, bySlug[0].slug);
    return { id: bySlug[0].id, slug: bySlug[0].slug };
  }

  const [result] = await pool.execute(
    `INSERT INTO companies (name, slug, brand_name, division_name, industry, currency, currency_symbol, status, address)
     VALUES (?, ?, ?, ?, ?, 'INR', '₹', 'active', ?)`,
    [
      SEED.companyName,
      SEED.companySlug,
      SEED.brandName,
      SEED.divisionName,
      SEED.industry,
      `${SEED.city}, West Bengal, India`,
    ]
  );

  const companyId = result.insertId;
  console.log("Created company id:", companyId, "slug:", SEED.companySlug);
  return { id: companyId, slug: SEED.companySlug };
}

async function main() {
  const company = await upsertCompany();
  const numericCompanyId = company.id;

  let branchId;
  const [existingBr] = await pool.execute(
    "SELECT id FROM branches WHERE company_id = ? AND (code = ? OR name = ?) LIMIT 1",
    [String(numericCompanyId), SEED.branchCode, SEED.branchName]
  );
  if (existingBr?.length && existingBr[0].id) {
    branchId = existingBr[0].id;
    console.log("Using existing branch:", branchId);
  } else {
    branchId = await branchModel.create({
      company_id: numericCompanyId,
      name: SEED.branchName,
      code: SEED.branchCode,
      city: SEED.city,
      is_active: 1,
      status: "active",
    });
    console.log("Created branch:", branchId);
  }

  let subBranchId;
  const [existingSb] = await pool.execute(
    "SELECT id FROM sub_branches WHERE code = ? OR name = ? LIMIT 1",
    [SEED.subCode, SEED.subName]
  );
  if (existingSb?.length && existingSb[0].id) {
    subBranchId = existingSb[0].id;
    console.log("Using existing sub-branch:", subBranchId);
  } else {
    subBranchId = await subBranchModel.create({
      branch_id: branchId,
      company_id: numericCompanyId,
      name: SEED.subName,
      code: SEED.subCode,
      city: SEED.city,
      status: "active",
    });
    console.log("Created sub-branch:", subBranchId);
  }

  try {
    const { invalidateCompanyCache } = require("../src/middlewares/companyScopeMiddleware");
    if (typeof invalidateCompanyCache === "function") invalidateCompanyCache();
  } catch {}

  console.log("\n--- Demo hierarchy ---");
  console.log("Company:", SEED.companyName);
  console.log("  slug:", SEED.companySlug, "| SQL id:", numericCompanyId);
  console.log("Branch:", SEED.branchName, "| id:", branchId);
  console.log("Sub-branch:", SEED.subName, "| id:", subBranchId);
  console.log("\nUI: Super Admin → /feature/companies → expand", SEED.brandName);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});