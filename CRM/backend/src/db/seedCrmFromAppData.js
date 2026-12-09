/**
 * Idempotent boot seed: if CRM SQL tables are empty, import from app_data JSON blobs.
 * Mapping uses crmLeadClientService / crmTaskService / crmProjectService (same as migrate_* scripts).
 *
 * app_data keys:
 *   leads, leads_{company}  → leads table (camelCase UI fields → columns via leadToRow)
 *   clients, clients_{company} → clients
 *   tasks, tasks_{company} → tasks
 *   projects, projects_{company} → projects
 */
const leadClientService = require("../services/crmLeadClientService");
const taskService = require("../services/crmTaskService");
const projectService = require("../services/crmProjectService");

function parseJson(val, fallback) {
  if (val == null) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

async function tableRowCount(conn, table) {
  const [rows] = await conn.query(`SELECT COUNT(*) AS c FROM \`${table}\``);
  return Number(rows[0].c) || 0;
}

async function loadMergedAppData(conn, prefix) {
  const [dbRows] = await conn.query(
    "SELECT module_key, data_json FROM app_data WHERE module_key = ? OR module_key LIKE ?",
    [prefix, `${prefix}_%`]
  );
  const map = new Map();
  for (const row of dbRows || []) {
    const key = String(row.module_key || "");
    const arr = parseJson(row.data_json, []);
    if (!Array.isArray(arr)) continue;
    let companyHint = null;
    if (key === prefix || key === `${prefix}_all`) companyHint = null;
    else if (key.startsWith(`${prefix}_`)) companyHint = key.slice(prefix.length + 1);

    for (const item of arr) {
      if (!item || item.id == null || item.id === "") continue;
      const id = String(item.id).toLowerCase().trim();
      const withComp = {
        ...item,
        companyId: item.companyId || item.company_id || companyHint || "tech",
      };
      const existing = map.get(id);
      if (!existing || (companyHint && companyHint !== "all" && companyHint !== "1")) {
        map.set(id, withComp);
      } else if (!existing.companyId && withComp.companyId) {
        map.set(id, withComp);
      }
    }
  }
  return Array.from(map.values());
}

async function seedLeads(conn) {
  const n = await tableRowCount(conn, "leads");
  if (n > 0) {
    return { table: "leads", status: "skipped", reason: "has_data", existingRows: n, seeded: 0 };
  }
  const items = await loadMergedAppData(conn, "leads");
  let ok = 0;
  let fail = 0;
  for (const lead of items) {
    const id = String(lead.id || "");
    if (!id || id.startsWith("clbl_")) {
      if (!id.toLowerCase().includes("lead") && !lead.name && !lead.phone) continue;
    }
    try {
      if (!lead.name) lead.name = lead.primaryContact || lead.phone || id;
      const slug = (await leadClientService.resolveCompanySlug(lead.companyId)) || "tech";
      await leadClientService.upsertLead({ ...lead, companyId: slug }, { skipDualWrite: true });
      ok++;
    } catch (err) {
      fail++;
      console.warn(`[seed] leads row fail ${lead.id}:`, err.message);
    }
  }
  const after = await tableRowCount(conn, "leads");
  return { table: "leads", status: "seeded", appDataItems: items.length, seeded: ok, failed: fail, sqlRows: after };
}

async function seedClients(conn) {
  const n = await tableRowCount(conn, "clients");
  if (n > 0) {
    return { table: "clients", status: "skipped", reason: "has_data", existingRows: n, seeded: 0 };
  }
  const items = await loadMergedAppData(conn, "clients");
  let ok = 0;
  let fail = 0;
  for (const client of items) {
    try {
      const slug = (await leadClientService.resolveCompanySlug(client.companyId)) || "tech";
      await leadClientService.upsertClient({ ...client, companyId: slug }, { skipDualWrite: true });
      ok++;
    } catch (err) {
      fail++;
      console.warn(`[seed] clients row fail ${client.id}:`, err.message);
    }
  }
  const after = await tableRowCount(conn, "clients");
  return { table: "clients", status: "seeded", appDataItems: items.length, seeded: ok, failed: fail, sqlRows: after };
}

async function seedTasks(conn) {
  const n = await tableRowCount(conn, "tasks");
  if (n > 0) {
    return { table: "tasks", status: "skipped", reason: "has_data", existingRows: n, seeded: 0 };
  }
  const items = await loadMergedAppData(conn, "tasks");
  let ok = 0;
  let fail = 0;
  for (const t of items) {
    try {
      const slug = (await leadClientService.resolveCompanySlug(t.companyId)) || "tech";
      await taskService.upsertTask({ ...t, companyId: slug });
      ok++;
    } catch (err) {
      fail++;
      console.warn(`[seed] tasks row fail ${t.id}:`, err.message);
    }
  }
  const after = await tableRowCount(conn, "tasks");
  return { table: "tasks", status: "seeded", appDataItems: items.length, seeded: ok, failed: fail, sqlRows: after };
}

async function seedProjects(conn) {
  const n = await tableRowCount(conn, "projects");
  if (n > 0) {
    return { table: "projects", status: "skipped", reason: "has_data", existingRows: n, seeded: 0 };
  }
  const items = await loadMergedAppData(conn, "projects");
  let ok = 0;
  let fail = 0;
  for (const p of items) {
    try {
      const slug = (await leadClientService.resolveCompanySlug(p.companyId)) || "tech";
      await projectService.upsertProject({ ...p, companyId: slug });
      ok++;
    } catch (err) {
      fail++;
      console.warn(`[seed] projects row fail ${p.id}:`, err.message);
    }
  }
  const after = await tableRowCount(conn, "projects");
  return { table: "projects", status: "seeded", appDataItems: items.length, seeded: ok, failed: fail, sqlRows: after };
}

/**
 * @param {import('mysql2/promise').PoolConnection} conn
 */
async function seedCrmFromAppData(conn) {
  if (process.env.SKIP_CRM_APP_DATA_SEED === "1") {
    console.log("[seed] SKIP_CRM_APP_DATA_SEED=1 — skipping app_data → SQL seed");
    return { skipped: true, results: [] };
  }

  const results = [];
  for (const fn of [seedLeads, seedClients, seedTasks, seedProjects]) {
    try {
      const r = await fn(conn);
      results.push(r);
      if (r.status === "skipped") {
        console.log(
          `[seed] ${r.table}: skipped (${r.existingRows} existing rows in SQL table)`
        );
      } else {
        console.log(
          `[seed] ${r.table}: seeded ${r.seeded} rows from app_data (${r.appDataItems} unique ids, ${r.failed} failed) → ${r.sqlRows} SQL rows`
        );
      }
    } catch (err) {
      console.error(`[seed] ${fn.name} error:`, err.message);
      results.push({ table: fn.name, status: "error", message: err.message });
    }
  }

  return { skipped: false, results };
}

module.exports = { seedCrmFromAppData };