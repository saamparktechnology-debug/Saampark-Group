const {
  migratePermissionsToSql,
  backfillModuleActions,
} = require("../../scripts/migrate_permissions_to_sql");

async function tableRowCount(conn, table) {
  const [rows] = await conn.query(`SELECT COUNT(*) AS c FROM \`${table}\``);
  return Number(rows[0].c) || 0;
}

/**
 * Idempotent boot step: seed modules/permissions matrices from app_data + users JSON.
 * @param {import('mysql2/promise').PoolConnection} conn
 */
async function seedPermissionsOnBoot(conn) {
  if (process.env.SKIP_PERMISSIONS_BOOT_MIGRATION === "1") {
    console.log("[permissions] SKIP_PERMISSIONS_BOOT_MIGRATION=1 — skipping");
    return { skipped: true, reason: "env" };
  }

  const modules = await tableRowCount(conn, "modules");
  const companyModules = await tableRowCount(conn, "company_modules");
  const rolePerms = await tableRowCount(conn, "role_permissions");
  const moduleActions = await tableRowCount(conn, "module_actions");

  if (modules > 0 && companyModules > 0 && rolePerms > 0) {
    if (moduleActions === 0) {
      const n = await backfillModuleActions(conn);
      console.log(`[permissions] module_actions backfill: ${n} rows`);
    } else {
      console.log(
        `[permissions] skipped (${modules} modules, ${moduleActions} module_actions, ${companyModules} company_modules, ${rolePerms} role_permissions present)`
      );
    }
    return { skipped: true, reason: "existing_data" };
  }

  console.log("[permissions] Running migrate_permissions_to_sql (boot)...");
  const stats = await migratePermissionsToSql(conn, { skipSqlFile: true, quiet: false });
  console.log("[permissions] Done:", stats);
  return { skipped: false, stats };
}

module.exports = { seedPermissionsOnBoot };