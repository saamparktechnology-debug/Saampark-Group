/**
 * Digital Marketing SQL source of truth (company / branch / sub-branch scoped).
 * Frontend uses /api/v1/crm/digital-marketing only.
 */
const pool = require("../config/db");
const { resolveCompanySlug } = require("./crmLeadClientService");

const COLUMN_KEYS = new Set([
  "id",
  "title",
  "client",
  "clientName",
  "clientId",
  "page",
  "status",
  "progress",
  "price",
  "baseAmount",
  "setupCharge",
  "discount",
  "gstRate",
  "gstAmount",
  "totalAmount",
  "finalPrice",
  "startDate",
  "deadline",
  "description",
  "labels",
  "members",
  "milestones",
  "companyId",
  "branchId",
  "branchName",
  "branchCode",
  "subBranchId",
  "subBranchName",
  "subBranchCode",
  "createdBy",
  "createdById",
  "createdByEmail",
  "createdAt",
  "updatedAt",
]);

function parseJson(val, fallback) {
  if (val == null) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function splitExtra(obj, columnKeys) {
  const extra = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (!columnKeys.has(k)) extra[k] = v;
  }
  return extra;
}

function toNum(v) {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function rowToCampaign(row) {
  if (!row) return null;
  const extra = parseJson(row.data_json, {}) || {};
  const labels = parseJson(row.labels_json, extra.labels || []) || [];
  const members = parseJson(row.assigned_team, extra.members || []) || [];
  const milestones = parseJson(row.milestones_json, extra.milestones || []) || [];
  const clientName = row.client_name || extra.client || extra.clientName || "Client";
  const finalPrice = toNum(row.final_price) ?? toNum(extra.totalAmount) ?? 0;
  const baseAmount = toNum(row.base_price) ?? toNum(extra.baseAmount);
  const setupCharge = toNum(row.setup_charge) ?? toNum(extra.setupCharge);
  const discount = toNum(row.discount) ?? toNum(extra.discount);
  const gstRate = toNum(row.gst_rate) ?? toNum(extra.gstRate) ?? 18;

  return {
    ...extra,
    id: String(row.external_id),
    title: row.title || extra.title || "Digital Marketing Campaign",
    client: clientName,
    clientName,
    clientId: row.client_id || extra.clientId || undefined,
    page: row.page || extra.page || "",
    status: row.status || extra.status || "Open",
    progress: row.progress != null ? Number(row.progress) : Number(extra.progress) || 0,
    price: row.price || extra.price || (finalPrice ? `₹${Number(finalPrice).toLocaleString("en-IN")}` : "₹0"),
    baseAmount: baseAmount != null ? baseAmount : undefined,
    setupCharge: setupCharge != null ? setupCharge : undefined,
    discount: discount != null ? discount : undefined,
    gstRate,
    gstAmount: extra.gstAmount,
    totalAmount: finalPrice || extra.totalAmount,
    finalPrice: finalPrice || undefined,
    startDate: row.start_date || extra.startDate || "-",
    deadline: row.deadline || extra.deadline || "-",
    description: row.description || extra.description || undefined,
    labels: Array.isArray(labels) ? labels : [],
    members: Array.isArray(members) ? members : [],
    milestones: Array.isArray(milestones) ? milestones : [],
    companyId: row.company_id || extra.companyId,
    branchId: row.branch_id || extra.branchId || undefined,
    branchName: extra.branchName,
    branchCode: extra.branchCode,
    subBranchId: row.sub_branch_id || extra.subBranchId || undefined,
    subBranchName: extra.subBranchName,
    subBranchCode: extra.subBranchCode,
    createdBy: row.created_by || extra.createdBy || undefined,
    createdById: extra.createdById,
    createdByEmail: extra.createdByEmail,
    taskBreakdown: extra.taskBreakdown || { todo: 0, inProgress: 0, review: 0, done: 0 },
    activityLogs: Array.isArray(extra.activityLogs) ? extra.activityLogs : [],
    paymentStatus: extra.paymentStatus || "Payment Pending",
  };
}

async function campaignToRow(campaign) {
  const companyId = (await resolveCompanySlug(campaign.companyId)) || "tech";
  const extra = splitExtra(campaign, COLUMN_KEYS);
  extra.branchName = campaign.branchName;
  extra.branchCode = campaign.branchCode;
  extra.subBranchName = campaign.subBranchName;
  extra.subBranchCode = campaign.subBranchCode;
  extra.taskBreakdown = campaign.taskBreakdown;
  extra.activityLogs = campaign.activityLogs;
  extra.gstAmount = campaign.gstAmount;
  extra.paymentStatus = campaign.paymentStatus;
  extra.paymentStructure = campaign.paymentStructure;
  extra.totalHours = campaign.totalHours;
  extra.createdById = campaign.createdById;
  extra.createdByEmail = campaign.createdByEmail;

  const clientName = campaign.client || campaign.clientName || null;
  const baseAmount = toNum(campaign.baseAmount);
  const setupCharge = toNum(campaign.setupCharge) || 0;
  const discount = toNum(campaign.discount) || 0;
  const gstRate = toNum(campaign.gstRate) ?? 18;
  let finalPrice = toNum(campaign.finalPrice) ?? toNum(campaign.totalAmount);
  if (finalPrice == null && baseAmount != null && baseAmount > 0) {
    const taxable = Math.max(0, baseAmount + setupCharge - discount);
    finalPrice = taxable + Math.round(taxable * (gstRate / 100));
  }

  return {
    external_id: String(campaign.id),
    company_id: companyId,
    branch_id: campaign.branchId ? String(campaign.branchId) : null,
    sub_branch_id: campaign.subBranchId ? String(campaign.subBranchId) : null,
    title: campaign.title || "Digital Marketing Campaign",
    client_id: campaign.clientId ? String(campaign.clientId) : null,
    client_name: clientName,
    page: campaign.page != null ? String(campaign.page) : null,
    description: campaign.description || null,
    start_date: campaign.startDate != null ? String(campaign.startDate) : null,
    deadline: campaign.deadline != null ? String(campaign.deadline) : null,
    base_price: baseAmount,
    setup_charge: setupCharge || null,
    discount: discount || null,
    gst_rate: gstRate,
    final_price: finalPrice,
    price: campaign.price != null ? String(campaign.price) : (finalPrice != null ? `₹${Number(finalPrice).toLocaleString("en-IN")}` : null),
    labels_json: JSON.stringify(Array.isArray(campaign.labels) ? campaign.labels : []),
    status: campaign.status || "Open",
    progress: typeof campaign.progress === "number" ? campaign.progress : 0,
    assigned_team: JSON.stringify(Array.isArray(campaign.members) ? campaign.members : []),
    milestones_json: JSON.stringify(Array.isArray(campaign.milestones) ? campaign.milestones : []),
    data_json: JSON.stringify(extra),
    created_by: campaign.createdBy || campaign.createdById || campaign.billedBy || null,
  };
}

async function listCampaigns(filters = {}) {
  const rawComp = filters.companyId;
  const params = [];
  let query = "SELECT * FROM digital_marketing WHERE deleted_at IS NULL";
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
  return (rows || []).map(rowToCampaign);
}

async function getCampaignByExternalId(externalId) {
  const [rows] = await pool.execute(
    "SELECT * FROM digital_marketing WHERE external_id = ? AND deleted_at IS NULL LIMIT 1",
    [String(externalId)]
  );
  return rowToCampaign(rows[0]);
}

async function upsertCampaign(campaignInput) {
  const row = await campaignToRow(campaignInput);
  await pool.execute(
    `INSERT INTO digital_marketing (
      external_id, company_id, branch_id, sub_branch_id, title, client_id, client_name, page,
      description, start_date, deadline, base_price, setup_charge, discount, gst_rate, final_price,
      price, labels_json, status, progress, assigned_team, milestones_json, data_json, created_by, deleted_at
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)
    ON DUPLICATE KEY UPDATE
      company_id=VALUES(company_id), branch_id=VALUES(branch_id), sub_branch_id=VALUES(sub_branch_id),
      title=VALUES(title), client_id=VALUES(client_id), client_name=VALUES(client_name), page=VALUES(page),
      description=VALUES(description), start_date=VALUES(start_date), deadline=VALUES(deadline),
      base_price=VALUES(base_price), setup_charge=VALUES(setup_charge), discount=VALUES(discount),
      gst_rate=VALUES(gst_rate), final_price=VALUES(final_price), price=VALUES(price),
      labels_json=VALUES(labels_json), status=VALUES(status), progress=VALUES(progress),
      assigned_team=VALUES(assigned_team), milestones_json=VALUES(milestones_json),
      data_json=VALUES(data_json), created_by=COALESCE(VALUES(created_by), created_by),
      deleted_at=NULL, updated_at=CURRENT_TIMESTAMP`,
    [
      row.external_id,
      row.company_id,
      row.branch_id,
      row.sub_branch_id,
      row.title,
      row.client_id,
      row.client_name,
      row.page,
      row.description,
      row.start_date,
      row.deadline,
      row.base_price,
      row.setup_charge,
      row.discount,
      row.gst_rate,
      row.final_price,
      row.price,
      row.labels_json,
      row.status,
      row.progress,
      row.assigned_team,
      row.milestones_json,
      row.data_json,
      row.created_by,
    ]
  );
  return getCampaignByExternalId(row.external_id);
}

async function softDeleteCampaign(externalId) {
  const [result] = await pool.execute(
    "UPDATE digital_marketing SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL",
    [String(externalId)]
  );
  return result.affectedRows > 0;
}

module.exports = {
  listCampaigns,
  getCampaignByExternalId,
  upsertCampaign,
  softDeleteCampaign,
  rowToCampaign,
};
