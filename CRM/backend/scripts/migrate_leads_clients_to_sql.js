/**
 * Ensure CRM leads/clients SQL tables, rename legacy leads if needed,
 * migrate app_data leads_* / clients_* → SQL rows.
 *
 * Run: node backend/scripts/migrate_leads_clients_to_sql.js
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const path = require("path");
const pool = require("../src/config/db");
const service = require("../src/services/crmLeadClientService");

function parseJson(val, fallback) {
  if (val == null) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

async function tableExists(name) {
  const [rows] = await pool.query("SHOW TABLES LIKE ?", [name]);
  return rows.length > 0;
}

async function getColumns(table) {
  const [rows] = await pool.query(`SHOW COLUMNS FROM \`${table}\``);
  return rows.map((r) => r.Field);
}

async function ensureSchema() {
  const hasLeads = await tableExists("leads");
  if (hasLeads) {
    const cols = await getColumns("leads");
    const isLegacy = cols.includes("first_name") && !cols.includes("external_id");
    if (isLegacy) {
      const legacyName = "leads_legacy_v1";
      if (!(await tableExists(legacyName))) {
        console.log(`Renaming legacy leads → ${legacyName}`);
        await pool.query(`RENAME TABLE leads TO ${legacyName}`);
      } else {
        console.log(`Dropping empty/conflicting legacy-shaped leads (backup exists as ${legacyName})`);
        await pool.query("DROP TABLE leads");
      }
    }
  }

  // Execute CREATE statements directly (avoid fragile SQL file splitting on Windows)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS leads (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      external_id VARCHAR(191) NOT NULL,
      company_id VARCHAR(100) NOT NULL,
      branch_id VARCHAR(128) NULL,
      sub_branch_id VARCHAR(128) NULL,
      lead_type ENUM('Organization','Person') NOT NULL DEFAULT 'Organization',
      name VARCHAR(255) NOT NULL,
      primary_contact VARCHAR(255) NULL,
      secondary_contact VARCHAR(255) NULL,
      phone VARCHAR(50) NULL,
      secondary_phone VARCHAR(50) NULL,
      email VARCHAR(191) NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'New',
      source VARCHAR(100) NULL,
      service VARCHAR(255) NULL,
      owner_user_id VARCHAR(100) NULL,
      caller_user_id VARCHAR(100) NULL,
      assigned_to_user_id VARCHAR(100) NULL,
      client_external_id VARCHAR(191) NULL,
      client_name VARCHAR(255) NULL,
      probability DECIMAL(5,2) NULL,
      deal_value DECIMAL(15,2) NULL,
      currency VARCHAR(10) DEFAULT 'INR',
      address TEXT NULL,
      city VARCHAR(100) NULL,
      state VARCHAR(100) NULL,
      district VARCHAR(100) NULL,
      zip VARCHAR(20) NULL,
      country VARCHAR(100) NULL,
      gst_number VARCHAR(50) NULL,
      website VARCHAR(255) NULL,
      reminder_at DATETIME NULL,
      is_locked TINYINT(1) NOT NULL DEFAULT 0,
      labels_json JSON NULL,
      data_json JSON NULL,
      created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL,
      PRIMARY KEY (id),
      UNIQUE KEY uk_leads_external (external_id),
      KEY idx_leads_tenant (company_id, branch_id, status, deleted_at),
      KEY idx_leads_phone (phone),
      KEY idx_leads_client (client_external_id),
      KEY idx_leads_sub (sub_branch_id, deleted_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS clients (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      external_id VARCHAR(191) NOT NULL,
      company_id VARCHAR(100) NOT NULL,
      branch_id VARCHAR(128) NULL,
      sub_branch_id VARCHAR(128) NULL,
      client_type VARCHAR(50) NULL,
      name VARCHAR(255) NOT NULL,
      primary_contact VARCHAR(255) NULL,
      email VARCHAR(191) NULL,
      phone VARCHAR(50) NULL,
      secondary_phone VARCHAR(50) NULL,
      address TEXT NULL,
      city VARCHAR(100) NULL,
      state VARCHAR(100) NULL,
      gst_number VARCHAR(50) NULL,
      status VARCHAR(30) DEFAULT 'Active',
      total_revenue DECIMAL(15,2) DEFAULT 0.00,
      owner_user_id VARCHAR(100) NULL,
      data_json JSON NULL,
      created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      deleted_at TIMESTAMP NULL,
      PRIMARY KEY (id),
      UNIQUE KEY uk_clients_external (external_id),
      KEY idx_clients_tenant (company_id, branch_id, deleted_at),
      KEY idx_clients_email (email),
      KEY idx_clients_sub (sub_branch_id, deleted_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const okLeads = await tableExists("leads");
  const okClients = await tableExists("clients");
  console.log("Schema ensured:", { leads: okLeads, clients: okClients });
  if (!okLeads || !okClients) {
    throw new Error("Failed to create leads/clients tables");
  }
}

async function loadAppDataArrays() {
  const [rows] = await pool.query(
    "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'leads%' OR module_key LIKE 'clients%'"
  );
  const leadsMap = new Map();
  const clientsMap = new Map();

  for (const row of rows || []) {
    const key = String(row.module_key || "");
    const arr = parseJson(row.data_json, []);
    if (!Array.isArray(arr)) continue;

    const isLeads = key === "leads" || key.startsWith("leads_");
    const isClients = key === "clients" || key.startsWith("clients_");
    if (!isLeads && !isClients) continue;

    const scopeHint = key.includes("_") ? key.split("_").slice(1).join("_") : null;

    for (const item of arr) {
      if (!item || !item.id) continue;
      const id = String(item.id).toLowerCase().trim();
      if (isLeads) {
        const prev = leadsMap.get(id);
        const merged = {
          ...(prev || {}),
          ...item,
          companyId: item.companyId || prev?.companyId || scopeHint || "tech",
        };
        leadsMap.set(id, merged);
      } else {
        const prev = clientsMap.get(id);
        const merged = {
          ...(prev || {}),
          ...item,
          companyId: item.companyId || prev?.companyId || scopeHint || "tech",
        };
        clientsMap.set(id, merged);
      }
    }
  }

  return {
    leads: Array.from(leadsMap.values()),
    clients: Array.from(clientsMap.values()),
  };
}

async function main() {
  await ensureSchema();
  const { leads, clients } = await loadAppDataArrays();
  console.log(`Found app_data: ${leads.length} unique leads, ${clients.length} unique clients`);

  let leadOk = 0;
  let leadFail = 0;
  for (const lead of leads) {
    const id = String(lead.id || "");
    // Skip non-lead junk accidentally stored under leads_* keys
    if (!id || id.startsWith("clbl_") || !id.toLowerCase().includes("lead")) {
      if (!lead.name && !lead.phone) continue;
    }
    try {
      if (!lead.name) lead.name = lead.primaryContact || lead.phone || id;
      await service.upsertLead(lead, { skipDualWrite: true });
      leadOk++;
    } catch (err) {
      leadFail++;
      console.warn("Lead migrate fail:", lead.id, err.message);
    }
  }

  let clientOk = 0;
  let clientFail = 0;
  for (const client of clients) {
    try {
      await service.upsertClient(client, { skipDualWrite: true });
      clientOk++;
    } catch (err) {
      clientFail++;
      console.warn("Client migrate fail:", client.id, err.message);
    }
  }

  // One dual-write pass after bulk migrate
  try {
    const allLeads = await service.listLeads({ companyId: "all" });
    await service.dualWriteAppData("leads", allLeads);
    const byComp = {};
    for (const l of allLeads) {
      const c = l.companyId || "tech";
      (byComp[c] = byComp[c] || []).push(l);
    }
    for (const [c, list] of Object.entries(byComp)) {
      await service.dualWriteAppData(`leads_${c}`, list);
    }
    const allClients = await service.listClients({ companyId: "all" });
    await service.dualWriteAppData("clients", allClients);
    const byCompC = {};
    for (const cl of allClients) {
      const c = cl.companyId || "tech";
      (byCompC[c] = byCompC[c] || []).push(cl);
    }
    for (const [c, list] of Object.entries(byCompC)) {
      await service.dualWriteAppData(`clients_${c}`, list);
    }
    console.log("Dual-write app_data mirrors refreshed.");
  } catch (err) {
    console.warn("Dual-write refresh failed:", err.message);
  }

  const [lc] = await pool.query("SELECT COUNT(*) AS n FROM leads WHERE deleted_at IS NULL");
  const [cc] = await pool.query("SELECT COUNT(*) AS n FROM clients WHERE deleted_at IS NULL");
  console.log(
    JSON.stringify(
      {
        migratedLeads: leadOk,
        failedLeads: leadFail,
        migratedClients: clientOk,
        failedClients: clientFail,
        sqlLeadCount: lc[0].n,
        sqlClientCount: cc[0].n,
      },
      null,
      2
    )
  );
  process.exit(leadFail + clientFail > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
