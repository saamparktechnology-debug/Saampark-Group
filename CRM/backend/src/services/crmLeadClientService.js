/**
 * Leads + Clients SQL source of truth (company / branch / sub-branch scoped).
 * Frontend-compatible camelCase JSON via columns + data_json merge.
 */
const pool = require("../config/db");

const LEAD_COLUMN_KEYS = new Set([
  "id",
  "type",
  "name",
  "primaryContact",
  "secondaryContact",
  "phone",
  "secondaryPhone",
  "email",
  "status",
  "source",
  "service",
  "owner",
  "caller",
  "assignedTo",
  "assigned_to",
  "clientId",
  "clientName",
  "probability",
  "value",
  "currency",
  "address",
  "city",
  "state",
  "district",
  "zip",
  "country",
  "gstNumber",
  "website",
  "reminderDate",
  "reminderTime",
  "isLocked",
  "labels",
  "companyId",
  "branchId",
  "subBranchId",
  "createdAt",
  "updatedAt",
]);

const CLIENT_COLUMN_KEYS = new Set([
  "id",
  "type",
  "name",
  "primaryContact",
  "email",
  "phone",
  "secondaryPhone",
  "address",
  "city",
  "state",
  "gstNumber",
  "status",
  "owner",
  "companyId",
  "branchId",
  "subBranchId",
  "totalInvoiced",
  "createdAt",
  "updatedAt",
]);

let _slugCache = null;
let _slugCacheAt = 0;

async function loadCompanySlugMap() {
  const now = Date.now();
  if (_slugCache && now - _slugCacheAt < 60_000) return _slugCache;
  const [rows] = await pool.query("SELECT id, slug FROM companies");
  const byId = {};
  const bySlug = {};
  for (const r of rows || []) {
    const slug = String(r.slug || "").toLowerCase().trim();
    const id = String(r.id);
    if (slug) {
      bySlug[slug] = slug;
      byId[id] = slug;
    }
  }
  // Known aliases used in app_data keys
  byId["1"] = byId["1"] || "tech";
  bySlug["saampark"] = bySlug["tech"] || "tech";
  bySlug["print"] = bySlug["consultancy"] || "consultancy";
  bySlug["digital"] = bySlug["consultancy"] || "consultancy";
  _slugCache = { byId, bySlug };
  _slugCacheAt = now;
  return _slugCache;
}

async function resolveCompanySlug(raw) {
  if (raw == null || raw === "" || raw === "all") return null;
  const s = String(raw).toLowerCase().trim();
  const map = await loadCompanySlugMap();
  // Prefer exact slug, then numeric/string company id (e.g. "4" → sourav-engineer-wala)
  if (map.bySlug[s]) return map.bySlug[s];
  if (map.byId[s]) return map.byId[s];
  if (/^\d+$/.test(s) && map.byId[s]) return map.byId[s];
  if (s.includes("consult") || s === "2") return map.bySlug.consultancy || map.byId["2"] || "consultancy";
  if (s.includes("tech") || s.includes("research") || s === "1") return map.bySlug.tech || map.byId["1"] || "tech";
  if (s.includes("sourav") || s === "4") {
    return map.bySlug["sourav-engineer-wala"] || map.byId["4"] || s;
  }
  return s;
}

function parseJson(val, fallback) {
  if (val == null) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function parseDealValue(val) {
  if (val == null || val === "") return null;
  if (typeof val === "number" && !Number.isNaN(val)) return val;
  const n = Number(String(val).replace(/[₹,\s]/g, ""));
  return Number.isFinite(n) ? n : null;
}

function buildReminderAt(dateStr, timeStr) {
  if (!dateStr) return null;
  const t = timeStr && String(timeStr).trim() ? String(timeStr).trim() : "00:00";
  const iso = `${String(dateStr).slice(0, 10)} ${t.length === 5 ? t + ":00" : t}`;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function splitExtra(obj, columnKeys) {
  const extra = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (!columnKeys.has(k)) extra[k] = v;
  }
  return extra;
}

function rowToLead(row) {
  if (!row) return null;
  const extra = parseJson(row.data_json, {}) || {};
  const labels = parseJson(row.labels_json, extra.labels || []) || [];
  const reminderAt = row.reminder_at ? new Date(row.reminder_at) : null;
  const createdAt =
    extra.createdAt ||
    (row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString());

  return {
    ...extra,
    id: row.external_id,
    type: row.lead_type || extra.type || "Organization",
    name: row.name || extra.name || "",
    primaryContact: row.primary_contact || extra.primaryContact || "",
    secondaryContact: row.secondary_contact || extra.secondaryContact || undefined,
    phone: row.phone || extra.phone || "",
    secondaryPhone: row.secondary_phone || extra.secondaryPhone || undefined,
    email: row.email || extra.email || undefined,
    status: row.status || extra.status || "New",
    source: row.source || extra.source || "",
    service: row.service || extra.service || undefined,
    owner: row.owner_user_id || extra.owner || "",
    caller: row.caller_user_id || extra.caller || undefined,
    assignedTo: row.assigned_to_user_id || extra.assignedTo || undefined,
    assigned_to: row.assigned_to_user_id || extra.assigned_to || undefined,
    clientId: row.client_external_id || extra.clientId || undefined,
    clientName: row.client_name || extra.clientName || undefined,
    probability: row.probability != null ? Number(row.probability) : extra.probability,
    value:
      row.deal_value != null
        ? extra.value || String(row.deal_value)
        : extra.value,
    currency: row.currency || extra.currency || "INR",
    address: row.address || extra.address || undefined,
    city: row.city || extra.city || undefined,
    state: row.state || extra.state || undefined,
    district: row.district || extra.district || undefined,
    zip: row.zip || extra.zip || undefined,
    country: row.country || extra.country || undefined,
    gstNumber: row.gst_number || extra.gstNumber || undefined,
    website: row.website || extra.website || undefined,
    reminderDate:
      extra.reminderDate ||
      (reminderAt ? reminderAt.toISOString().slice(0, 10) : undefined),
    reminderTime:
      extra.reminderTime ||
      (reminderAt
        ? reminderAt.toISOString().slice(11, 16)
        : undefined),
    isLocked: row.is_locked === 1 || row.is_locked === true || !!extra.isLocked,
    labels: Array.isArray(labels) ? labels : [],
    companyId: row.company_id || extra.companyId,
    branchId: row.branch_id || extra.branchId || undefined,
    subBranchId: row.sub_branch_id || extra.subBranchId || undefined,
    createdAt,
  };
}

function rowToClient(row) {
  if (!row) return null;
  const extra = parseJson(row.data_json, {}) || {};
  const createdAt =
    extra.createdAt ||
    (row.created_at ? new Date(row.created_at).getTime() : Date.now());

  return {
    ...extra,
    id: row.external_id,
    type: row.client_type || extra.type || undefined,
    name: row.name || extra.name || "",
    primaryContact: row.primary_contact || extra.primaryContact || "",
    email: row.email || extra.email || undefined,
    phone: row.phone || extra.phone || "",
    secondaryPhone: row.secondary_phone || extra.secondaryPhone || undefined,
    address: row.address || extra.address || undefined,
    city: row.city || extra.city || undefined,
    state: row.state || extra.state || undefined,
    gstNumber: row.gst_number || extra.gstNumber || undefined,
    status: row.status || extra.status || "Active",
    owner: row.owner_user_id || extra.owner || undefined,
    companyId: row.company_id || extra.companyId,
    branchId: row.branch_id || extra.branchId || undefined,
    subBranchId: row.sub_branch_id || extra.subBranchId || undefined,
    totalInvoiced:
      extra.totalInvoiced ||
      (row.total_revenue != null ? `₹${row.total_revenue}` : "₹0"),
    group: extra.group || "VIP",
    label: extra.label || "",
    labelColor: extra.labelColor || "#3b82f6",
    projectsCount: extra.projectsCount || 0,
    paymentReceived: extra.paymentReceived || "₹0",
    due: extra.due || "₹0",
    createdAt,
  };
}

async function leadToRow(lead) {
  const companyId = (await resolveCompanySlug(lead.companyId)) || "tech";
  const extra = splitExtra(lead, LEAD_COLUMN_KEYS);
  // Keep display helpers in data_json
  extra.companyName = lead.companyName;
  extra.branchName = lead.branchName;
  extra.subBranchName = lead.subBranchName;
  extra.assignedBranchId = lead.assignedBranchId;
  extra.assignedBranchName = lead.assignedBranchName;
  extra.reminderNotes = lead.reminderNotes;
  extra.lockedReason = lead.lockedReason;
  extra.isExplicitlyUnlocked = lead.isExplicitlyUnlocked;
  extra.unlockedBy = lead.unlockedBy;
  extra.unlockedByRole = lead.unlockedByRole;
  extra.unlockedById = lead.unlockedById;
  extra.unlockedAt = lead.unlockedAt;
  extra.unlockedByAdmin = lead.unlockedByAdmin;
  extra.unlockedByClient = lead.unlockedByClient;
  extra.createdBy = lead.createdBy;
  extra.createdById = lead.createdById;
  extra.createdByName = lead.createdByName;
  extra.createdByEmail = lead.createdByEmail;
  extra.createdByRole = lead.createdByRole;
  extra.isClientPrivate = lead.isClientPrivate;
  extra.ownerAvatar = lead.ownerAvatar;
  extra.managers = lead.managers;
  extra.relatedTo = lead.relatedTo;
  extra.transferredBy = lead.transferredBy;
  extra.transferredByRole = lead.transferredByRole;
  extra.transferredAt = lead.transferredAt;
  extra.isExistingClient = lead.isExistingClient;
  extra.expectedTimeline = lead.expectedTimeline;
  extra.expectedStartDate = lead.expectedStartDate;
  extra.projectRequirement = lead.projectRequirement;
  extra.vatNumber = lead.vatNumber;
  extra.value = lead.value;
  extra.reminderDate = lead.reminderDate;
  extra.reminderTime = lead.reminderTime;

  return {
    external_id: String(lead.id),
    company_id: companyId,
    branch_id: lead.branchId ? String(lead.branchId) : null,
    sub_branch_id: lead.subBranchId ? String(lead.subBranchId) : null,
    lead_type: lead.type === "Person" ? "Person" : "Organization",
    name: lead.name || "Untitled Lead",
    primary_contact: lead.primaryContact || null,
    secondary_contact: lead.secondaryContact || null,
    phone: lead.phone || null,
    secondary_phone: lead.secondaryPhone || null,
    email: lead.email || null,
    status: lead.status || "New",
    source: lead.source || null,
    service: lead.service || null,
    owner_user_id: lead.owner ? String(lead.owner) : null,
    caller_user_id: lead.caller ? String(lead.caller) : null,
    assigned_to_user_id: lead.assignedTo || lead.assigned_to
      ? String(lead.assignedTo || lead.assigned_to)
      : null,
    client_external_id: lead.clientId ? String(lead.clientId) : null,
    client_name: lead.clientName || null,
    probability: lead.probability != null ? Number(lead.probability) : null,
    deal_value: parseDealValue(lead.value),
    currency: lead.currency || "INR",
    address: lead.address || null,
    city: lead.city || null,
    state: lead.state || null,
    district: lead.district || null,
    zip: lead.zip || null,
    country: lead.country || null,
    gst_number: lead.gstNumber || null,
    website: lead.website || null,
    reminder_at: buildReminderAt(lead.reminderDate, lead.reminderTime),
    is_locked: lead.isLocked ? 1 : 0,
    labels_json: JSON.stringify(Array.isArray(lead.labels) ? lead.labels : []),
    data_json: JSON.stringify(extra),
  };
}

async function clientToRow(client) {
  const companyId = (await resolveCompanySlug(client.companyId)) || "tech";
  const extra = splitExtra(client, CLIENT_COLUMN_KEYS);
  extra.companyName = client.companyName;
  extra.branchName = client.branchName;
  extra.branchCode = client.branchCode;
  extra.subBranchName = client.subBranchName;
  extra.group = client.group;
  extra.label = client.label;
  extra.labelColor = client.labelColor;
  extra.projectsCount = client.projectsCount;
  extra.paymentReceived = client.paymentReceived;
  extra.due = client.due;
  extra.managers = client.managers;
  extra.designation = client.designation;
  extra.district = client.district;
  extra.zip = client.zip;
  extra.country = client.country;
  extra.vatNumber = client.vatNumber;
  extra.currency = client.currency;
  extra.disableOnlinePayment = client.disableOnlinePayment;
  extra.website = client.website;
  extra.createdBy = client.createdBy;
  extra.createdById = client.createdById;
  extra.createdByName = client.createdByName;
  extra.createdByEmail = client.createdByEmail;
  extra.createdByRole = client.createdByRole;
  extra.isClientPrivate = client.isClientPrivate;
  extra.totalInvoiced = client.totalInvoiced;

  return {
    external_id: String(client.id),
    company_id: companyId,
    branch_id: client.branchId ? String(client.branchId) : null,
    sub_branch_id: client.subBranchId ? String(client.subBranchId) : null,
    client_type: client.type || null,
    name: client.name || "Untitled Client",
    primary_contact: client.primaryContact || null,
    email: client.email || null,
    phone: client.phone || null,
    secondary_phone: client.secondaryPhone || null,
    address: client.address || null,
    city: client.city || null,
    state: client.state || null,
    gst_number: client.gstNumber || null,
    status: client.status || "Active",
    total_revenue: parseDealValue(client.totalInvoiced) || 0,
    owner_user_id: client.owner ? String(client.owner) : null,
    data_json: JSON.stringify(extra),
  };
}

function appendScopeFilters(query, params, { companyId, branchId, subBranchId }) {
  if (companyId && companyId !== "all") {
    query += " AND company_id = ?";
    params.push(companyId);
  }
  if (branchId && branchId !== "all") {
    query += " AND branch_id = ?";
    params.push(String(branchId));
  }
  if (subBranchId && subBranchId !== "all") {
    query += " AND sub_branch_id = ?";
    params.push(String(subBranchId));
  }
  return query;
}

async function dualWriteAppData(moduleKey, list) {
  try {
    await pool.execute(
      `INSERT INTO app_data (module_key, data_json, updated_at)
       VALUES (?, ?, NOW())
       ON DUPLICATE KEY UPDATE data_json = VALUES(data_json), updated_at = NOW()`,
      [moduleKey, JSON.stringify(list || [])]
    );
  } catch (err) {
    console.warn("[crmLeadClient] dualWriteAppData failed:", moduleKey, err.message);
  }
}

async function listLeads(filters = {}) {
  const companyId = await resolveCompanySlug(filters.companyId);
  const branchId = filters.branchId;
  const subBranchId = filters.subBranchId;
  const params = [];
  let query = "SELECT * FROM leads WHERE deleted_at IS NULL";
  query = appendScopeFilters(query, params, {
    companyId: companyId || (filters.companyId === "all" ? null : companyId),
    branchId,
    subBranchId,
  });
  // When Super Admin asks all, companyId stays null
  if (!filters.companyId || filters.companyId === "all") {
    // no company filter
  }
  query += " ORDER BY id DESC";
  const [rows] = await pool.execute(query, params);
  return (rows || []).map(rowToLead);
}

async function getLeadByExternalId(externalId) {
  const [rows] = await pool.execute(
    "SELECT * FROM leads WHERE external_id = ? AND deleted_at IS NULL LIMIT 1",
    [String(externalId)]
  );
  return rowToLead(rows[0]);
}

async function upsertLead(leadInput, opts = {}) {
  const row = await leadToRow(leadInput);
  await pool.execute(
    `INSERT INTO leads (
      external_id, company_id, branch_id, sub_branch_id, lead_type, name,
      primary_contact, secondary_contact, phone, secondary_phone, email,
      status, source, service, owner_user_id, caller_user_id, assigned_to_user_id,
      client_external_id, client_name, probability, deal_value, currency,
      address, city, state, district, zip, country, gst_number, website,
      reminder_at, is_locked, labels_json, data_json, deleted_at
    ) VALUES (
      ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL
    )
    ON DUPLICATE KEY UPDATE
      company_id=VALUES(company_id), branch_id=VALUES(branch_id), sub_branch_id=VALUES(sub_branch_id),
      lead_type=VALUES(lead_type), name=VALUES(name), primary_contact=VALUES(primary_contact),
      secondary_contact=VALUES(secondary_contact), phone=VALUES(phone), secondary_phone=VALUES(secondary_phone),
      email=VALUES(email), status=VALUES(status), source=VALUES(source), service=VALUES(service),
      owner_user_id=VALUES(owner_user_id), caller_user_id=VALUES(caller_user_id),
      assigned_to_user_id=VALUES(assigned_to_user_id), client_external_id=VALUES(client_external_id),
      client_name=VALUES(client_name), probability=VALUES(probability), deal_value=VALUES(deal_value),
      currency=VALUES(currency), address=VALUES(address), city=VALUES(city), state=VALUES(state),
      district=VALUES(district), zip=VALUES(zip), country=VALUES(country), gst_number=VALUES(gst_number),
      website=VALUES(website), reminder_at=VALUES(reminder_at), is_locked=VALUES(is_locked),
      labels_json=VALUES(labels_json), data_json=VALUES(data_json), deleted_at=NULL,
      updated_at=CURRENT_TIMESTAMP`,
    [
      row.external_id,
      row.company_id,
      row.branch_id,
      row.sub_branch_id,
      row.lead_type,
      row.name,
      row.primary_contact,
      row.secondary_contact,
      row.phone,
      row.secondary_phone,
      row.email,
      row.status,
      row.source,
      row.service,
      row.owner_user_id,
      row.caller_user_id,
      row.assigned_to_user_id,
      row.client_external_id,
      row.client_name,
      row.probability,
      row.deal_value,
      row.currency,
      row.address,
      row.city,
      row.state,
      row.district,
      row.zip,
      row.country,
      row.gst_number,
      row.website,
      row.reminder_at,
      row.is_locked,
      row.labels_json,
      row.data_json,
    ]
  );

  const saved = await getLeadByExternalId(row.external_id);

  // Dual-write scoped + all mirrors (transition)
  if (!opts.skipDualWrite) {
    try {
      const scoped = await listLeadsFixed({ companyId: row.company_id });
      await dualWriteAppData(`leads_${row.company_id}`, scoped);
      const all = await listLeadsFixed({ companyId: "all" });
      await dualWriteAppData("leads", all);
    } catch (_) {}
  }

  return saved;
}

async function softDeleteLead(externalId) {
  const [result] = await pool.execute(
    "UPDATE leads SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL",
    [String(externalId)]
  );
  if (result.affectedRows) {
    const all = await listLeads({ companyId: "all" });
    await dualWriteAppData("leads", all);
  }
  return result.affectedRows > 0;
}

async function listClients(filters = {}) {
  const companyId = await resolveCompanySlug(filters.companyId);
  const params = [];
  let query = "SELECT * FROM clients WHERE deleted_at IS NULL";
  query = appendScopeFilters(query, params, {
    companyId: !filters.companyId || filters.companyId === "all" ? null : companyId,
    branchId: filters.branchId,
    subBranchId: filters.subBranchId,
  });
  query += " ORDER BY id DESC";
  const [rows] = await pool.execute(query, params);
  return (rows || []).map(rowToClient);
}

async function getClientByExternalId(externalId) {
  const [rows] = await pool.execute(
    "SELECT * FROM clients WHERE external_id = ? AND deleted_at IS NULL LIMIT 1",
    [String(externalId)]
  );
  return rowToClient(rows[0]);
}

async function upsertClient(clientInput, opts = {}) {
  const row = await clientToRow(clientInput);
  await pool.execute(
    `INSERT INTO clients (
      external_id, company_id, branch_id, sub_branch_id, client_type, name,
      primary_contact, email, phone, secondary_phone, address, city, state,
      gst_number, status, total_revenue, owner_user_id, data_json, deleted_at
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)
    ON DUPLICATE KEY UPDATE
      company_id=VALUES(company_id), branch_id=VALUES(branch_id), sub_branch_id=VALUES(sub_branch_id),
      client_type=VALUES(client_type), name=VALUES(name), primary_contact=VALUES(primary_contact),
      email=VALUES(email), phone=VALUES(phone), secondary_phone=VALUES(secondary_phone),
      address=VALUES(address), city=VALUES(city), state=VALUES(state), gst_number=VALUES(gst_number),
      status=VALUES(status), total_revenue=VALUES(total_revenue), owner_user_id=VALUES(owner_user_id),
      data_json=VALUES(data_json), deleted_at=NULL, updated_at=CURRENT_TIMESTAMP`,
    [
      row.external_id,
      row.company_id,
      row.branch_id,
      row.sub_branch_id,
      row.client_type,
      row.name,
      row.primary_contact,
      row.email,
      row.phone,
      row.secondary_phone,
      row.address,
      row.city,
      row.state,
      row.gst_number,
      row.status,
      row.total_revenue,
      row.owner_user_id,
      row.data_json,
    ]
  );

  const saved = await getClientByExternalId(row.external_id);
  if (!opts.skipDualWrite) {
    try {
      const scoped = await listClientsFixed({ companyId: row.company_id });
      await dualWriteAppData(`clients_${row.company_id}`, scoped);
      const all = await listClientsFixed({ companyId: "all" });
      await dualWriteAppData("clients", all);
    } catch (_) {}
  }
  return saved;
}

async function softDeleteClient(externalId) {
  const [result] = await pool.execute(
    "UPDATE clients SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL",
    [String(externalId)]
  );
  if (result.affectedRows) {
    const all = await listClients({ companyId: "all" });
    await dualWriteAppData("clients", all);
  }
  return result.affectedRows > 0;
}

/** Fix listLeads when companyId is all — don't pass bogus slug */
async function listLeadsFixed(filters = {}) {
  const rawComp = filters.companyId;
  const params = [];
  let query = "SELECT * FROM leads WHERE deleted_at IS NULL";
  if (rawComp && rawComp !== "all") {
    const companyId = await resolveCompanySlug(rawComp);
    if (companyId) {
      query += " AND company_id = ?";
      params.push(companyId);
    }
  }
  if (filters.branchId && filters.branchId !== "all") {
    query += " AND branch_id = ?";
    params.push(String(filters.branchId));
  }
  if (filters.subBranchId && filters.subBranchId !== "all") {
    query += " AND sub_branch_id = ?";
    params.push(String(filters.subBranchId));
  }
  query += " ORDER BY id DESC";
  const [rows] = await pool.execute(query, params);
  return (rows || []).map(rowToLead);
}

async function listClientsFixed(filters = {}) {
  const rawComp = filters.companyId;
  const params = [];
  let query = "SELECT * FROM clients WHERE deleted_at IS NULL";
  if (rawComp && rawComp !== "all") {
    const companyId = await resolveCompanySlug(rawComp);
    if (companyId) {
      query += " AND company_id = ?";
      params.push(companyId);
    }
  }
  if (filters.branchId && filters.branchId !== "all") {
    query += " AND branch_id = ?";
    params.push(String(filters.branchId));
  }
  if (filters.subBranchId && filters.subBranchId !== "all") {
    query += " AND sub_branch_id = ?";
    params.push(String(filters.subBranchId));
  }
  query += " ORDER BY id DESC";
  const [rows] = await pool.execute(query, params);
  return (rows || []).map(rowToClient);
}

module.exports = {
  resolveCompanySlug,
  listLeads: listLeadsFixed,
  getLeadByExternalId,
  upsertLead,
  softDeleteLead,
  listClients: listClientsFixed,
  getClientByExternalId,
  upsertClient,
  softDeleteClient,
  rowToLead,
  rowToClient,
  dualWriteAppData,
};
