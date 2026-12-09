/**
 * Rename legacy-shaped CRM tables so numbered SQL migrations can create CRM v2 tables.
 */

async function tableExists(conn, name) {
  const [rows] = await conn.query("SHOW TABLES LIKE ?", [name]);
  return rows.length > 0;
}

async function getColumns(conn, table) {
  const [rows] = await conn.query(`SHOW COLUMNS FROM \`${table}\``);
  return rows.map((r) => r.Field);
}

async function renameLegacyIfNeeded(conn, table, legacyName, isLegacy) {
  if (!(await tableExists(conn, table))) return;
  const cols = await getColumns(conn, table);
  if (!isLegacy(cols)) return;

  if (!(await tableExists(conn, legacyName))) {
    console.log(`[migrations] Renaming legacy ${table} → ${legacyName}`);
    await conn.query(`RENAME TABLE \`${table}\` TO \`${legacyName}\``);
    return;
  }
  console.log(
    `[migrations] Dropping conflicting legacy-shaped ${table} (backup exists as ${legacyName})`
  );
  await conn.query(`DROP TABLE \`${table}\``);
}

async function ensureCrmLegacyRenames(conn) {
  await renameLegacyIfNeeded(conn, "leads", "leads_legacy_v1", (cols) =>
    cols.includes("first_name") && !cols.includes("external_id")
  );
  await renameLegacyIfNeeded(conn, "tasks", "tasks_legacy_v1", (cols) =>
    cols.includes("lead_id") && !cols.includes("external_id")
  );
  await renameLegacyIfNeeded(conn, "projects", "projects_legacy_v1", (cols) =>
    cols.includes("client_id") && !cols.includes("external_id")
  );
}

async function ensureCrmLegacyRenamesBeforeMigration(conn, migrationName) {
  if (/^004_/i.test(migrationName)) {
    await ensureCrmLegacyRenames(conn);
    return;
  }
  if (/^005_/i.test(migrationName)) {
    await renameLegacyIfNeeded(conn, "tasks", "tasks_legacy_v1", (cols) =>
      cols.includes("lead_id") && !cols.includes("external_id")
    );
    return;
  }
  if (/^006_/i.test(migrationName)) {
    await renameLegacyIfNeeded(conn, "projects", "projects_legacy_v1", (cols) =>
      cols.includes("client_id") && !cols.includes("external_id")
    );
  }
}

module.exports = {
  ensureCrmLegacyRenames,
  ensureCrmLegacyRenamesBeforeMigration,
  tableExists,
  getColumns,
};