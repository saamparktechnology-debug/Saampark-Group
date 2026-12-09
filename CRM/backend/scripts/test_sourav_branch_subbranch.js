/**
 * Create test branch + sub-branch under Sourav company and verify module APIs.
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../src/config/db");
const access = require("../src/services/accessPermissionService");

async function main() {
  const [companies] = await pool.execute(
    `SELECT id, slug, name FROM companies
     WHERE name LIKE '%SOURAV%' OR slug LIKE '%sourav%'`
  );
  console.log("companies:", companies);
  if (!companies.length) throw new Error("Sourav company not found");

  const company = companies[0];
  const companyId = company.id;
  const companySlug = company.slug;

  const branchId = `br_sourav_test_${Date.now()}`;
  const branchName = "Sourav Test Branch";

  // Detect branches columns
  const [bCols] = await pool.execute("SHOW COLUMNS FROM branches");
  const bFields = new Set(bCols.map((c) => c.Field));
  console.log("branch cols sample:", [...bFields].slice(0, 15));

  // Insert branch (minimal required fields)
  if (bFields.has("company_id") && bFields.has("name") && bFields.has("id")) {
    const statusCol = bFields.has("status") ? ", status" : "";
    const statusVal = bFields.has("status") ? ", 'Active'" : "";
    await pool.execute(
      `INSERT INTO branches (id, company_id, name${statusCol}) VALUES (?, ?, ?${statusVal})`,
      [branchId, String(companyId), branchName]
    );
  } else {
    throw new Error("Unexpected branches schema");
  }
  console.log("created branch:", { branchId, branchName, companyId });

  // Sub-branch columns
  const [sbCols] = await pool.execute("SHOW COLUMNS FROM sub_branches");
  const sbFields = new Set(sbCols.map((c) => c.Field));
  console.log("sub_branch cols sample:", [...sbFields].slice(0, 20));

  const subId = `sub_sourav_test_${Date.now()}`;
  const subName = "Sourav Test Sub-Branch";

  const parentCol = sbFields.has("parent_branch_id")
    ? "parent_branch_id"
    : sbFields.has("branch_id")
      ? "branch_id"
      : null;
  if (!parentCol) throw new Error("No parent branch column on sub_branches");

  const cols = ["id", "name", "company_id", parentCol];
  const vals = [subId, subName, String(companyId), branchId];
  if (sbFields.has("revenue_share_pct")) {
    cols.push("revenue_share_pct");
    vals.push(0);
  }
  if (sbFields.has("status")) {
    cols.push("status");
    vals.push("Active");
  }

  await pool.execute(
    `INSERT INTO sub_branches (${cols.join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`,
    vals
  );
  console.log("created sub-branch:", { subId, subName, parent: branchId });

  // Module tests
  await access.saveBranchModules(branchId, ["Dashboard", "Leads", "Clients", "Tasks"]);
  const bMods = await access.getBranchModules(branchId);
  const bEnabled = bMods.filter((r) => r.enabled).map((r) => r.name);
  console.log("branch modules enabled:", bEnabled);

  await access.saveSubBranchModules(subId, ["Dashboard", "Leads"]);
  const sMods = await access.getSubBranchModules(subId);
  const sEnabled = sMods.filter((r) => r.enabled).map((r) => r.name);
  console.log("sub-branch modules enabled:", sEnabled);

  // List under company
  const [brList] = await pool.execute(
    "SELECT id, name, company_id FROM branches WHERE company_id IN (?, ?) ORDER BY created_at DESC LIMIT 10",
    [String(companyId), companySlug]
  ).catch(async () => {
    const [x] = await pool.execute(
      "SELECT id, name, company_id FROM branches WHERE company_id = ? LIMIT 10",
      [String(companyId)]
    );
    return [x];
  });
  console.log("branches under Sourav:", brList);

  const [sbList] = await pool.execute(
    `SELECT id, name, company_id, ${parentCol} AS parent FROM sub_branches
     WHERE company_id IN (?, ?) OR ${parentCol} = ?
     ORDER BY id DESC LIMIT 10`,
    [String(companyId), companySlug, branchId]
  ).catch(async () => {
    const [x] = await pool.execute(
      `SELECT id, name, company_id, ${parentCol} AS parent FROM sub_branches WHERE ${parentCol} = ?`,
      [branchId]
    );
    return [x];
  });
  console.log("sub-branches related:", sbList);

  console.log("\n=== TEST OK ===");
  console.log({
    company: { id: companyId, slug: companySlug, name: company.name },
    branch: { id: branchId, name: branchName },
    subBranch: { id: subId, name: subName },
    branchModules: bEnabled,
    subBranchModules: sEnabled,
  });

  await pool.end();
}

main().catch(async (e) => {
  console.error(e);
  try {
    await pool.end();
  } catch {}
  process.exit(1);
});
