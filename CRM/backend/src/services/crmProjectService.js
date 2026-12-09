/**
 * CRM Projects SQL source of truth (company / branch / sub-branch scoped).
 * No app_data dual-write — frontend uses /api/v1/crm/projects only.
 */
const pool = require("../config/db");
const { resolveCompanySlug } = require("./crmLeadClientService");

const PROJECT_COLUMN_KEYS = new Set([
  "id",
  "title",
  "projectType",
  "client",
  "clientName",
  "clientId",
  "clientEmail",
  "clientPhone",
  "status",
  "progress",
  "price",
  "paidAmount",
  "dueAmount",
  "paymentStatus",
  "category",
  "startDate",
  "deadline",
  "description",
  "invoiceId",
  "invoiceNumber",
  "starred",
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

function rowToProject(row) {
  if (!row) return null;
  const extra = parseJson(row.data_json, {}) || {};
  const labels = parseJson(row.labels_json, extra.labels || []) || [];
  const members = parseJson(row.members_json, extra.members || []) || [];
  const milestones = parseJson(row.milestones_json, extra.milestones || []) || [];
  const clientName = row.client_name || extra.client || extra.clientName || "Client";

  return {
    ...extra,
    id: String(row.external_id),
    title: row.title || extra.title || "Client Project",
    projectType: row.project_type || extra.projectType || undefined,
    client: clientName,
    clientName,
    clientId: row.client_external_id || extra.clientId || undefined,
    clientEmail: row.client_email || extra.clientEmail || undefined,
    clientPhone: row.client_phone || extra.clientPhone || undefined,
    status: row.status || extra.status || "Open",
    progress: row.progress != null ? Number(row.progress) : Number(extra.progress) || 0,
    price: row.price || extra.price || "₹0",
    paidAmount: row.paid_amount || extra.paidAmount || undefined,
    dueAmount: row.due_amount != null ? row.due_amount : extra.dueAmount,
    paymentStatus: row.payment_status || extra.paymentStatus || undefined,
    category: row.category || extra.category || undefined,
    startDate: row.start_date || extra.startDate || "-",
    deadline: row.deadline || extra.deadline || "-",
    description: row.description || extra.description || undefined,
    invoiceId: row.invoice_id || extra.invoiceId || undefined,
    invoiceNumber: row.invoice_number || extra.invoiceNumber || undefined,
    starred: row.starred === 1 || row.starred === true || !!extra.starred,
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
    taskBreakdown: extra.taskBreakdown || { todo: 0, inProgress: 0, review: 0, done: 0 },
    activityLogs: Array.isArray(extra.activityLogs) ? extra.activityLogs : [],
  };
}

async function projectToRow(project) {
  const companyId = (await resolveCompanySlug(project.companyId)) || "tech";
  const extra = splitExtra(project, PROJECT_COLUMN_KEYS);
  extra.branchName = project.branchName;
  extra.branchCode = project.branchCode;
  extra.subBranchName = project.subBranchName;
  extra.subBranchCode = project.subBranchCode;
  extra.taskBreakdown = project.taskBreakdown;
  extra.activityLogs = project.activityLogs;
  extra.totalHours = project.totalHours;
  extra.paymentStructure = project.paymentStructure;
  extra.advanceAmount = project.advanceAmount;
  extra.installmentsCount = project.installmentsCount;
  extra.installmentAmount = project.installmentAmount;
  extra.subscriptionId = project.subscriptionId;
  extra.baseAmount = project.baseAmount;
  extra.setupCharge = project.setupCharge;
  extra.discount = project.discount;
  extra.gstRate = project.gstRate;
  extra.gstAmount = project.gstAmount;
  extra.totalAmount = project.totalAmount;
  extra.items = project.items;
  extra.discountsList = project.discountsList;
  extra.billedBy = project.billedBy;
  extra.createdById = project.createdById;
  extra.createdByEmail = project.createdByEmail;
  extra.quotationId = project.quotationId;
  extra.quotationNumber = project.quotationNumber;
  extra.quotationData = project.quotationData;
  extra.estimateId = project.estimateId;
  extra.estimateNumber = project.estimateNumber;
  extra.estimateData = project.estimateData;
  extra.marketingPackage = project.marketingPackage;
  extra.techStack = project.techStack;
  extra.gitUrl = project.gitUrl;

  const clientName = project.client || project.clientName || null;

  return {
    external_id: String(project.id),
    company_id: companyId,
    branch_id: project.branchId ? String(project.branchId) : null,
    sub_branch_id: project.subBranchId ? String(project.subBranchId) : null,
    title: project.title || "Client Project",
    project_type: project.projectType || null,
    client_name: clientName,
    client_external_id: project.clientId ? String(project.clientId) : null,
    client_email: project.clientEmail || null,
    client_phone: project.clientPhone || null,
    status: project.status || "Open",
    progress: typeof project.progress === "number" ? project.progress : 0,
    price: project.price != null ? String(project.price) : null,
    paid_amount: project.paidAmount != null ? String(project.paidAmount) : null,
    due_amount: project.dueAmount != null ? String(project.dueAmount) : null,
    payment_status: project.paymentStatus || null,
    category: project.category || null,
    start_date: project.startDate != null ? String(project.startDate) : null,
    deadline: project.deadline != null ? String(project.deadline) : null,
    description: project.description || null,
    invoice_id: project.invoiceId ? String(project.invoiceId) : null,
    invoice_number: project.invoiceNumber ? String(project.invoiceNumber) : null,
    starred: project.starred ? 1 : 0,
    labels_json: JSON.stringify(Array.isArray(project.labels) ? project.labels : []),
    members_json: JSON.stringify(Array.isArray(project.members) ? project.members : []),
    milestones_json: JSON.stringify(Array.isArray(project.milestones) ? project.milestones : []),
    data_json: JSON.stringify(extra),
  };
}

async function listProjects(filters = {}) {
  const rawComp = filters.companyId;
  const params = [];
  let query = "SELECT * FROM projects WHERE deleted_at IS NULL";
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
  return (rows || []).map(rowToProject);
}

async function getProjectByExternalId(externalId) {
  const [rows] = await pool.execute(
    "SELECT * FROM projects WHERE external_id = ? AND deleted_at IS NULL LIMIT 1",
    [String(externalId)]
  );
  return rowToProject(rows[0]);
}

async function upsertProject(projectInput) {
  const row = await projectToRow(projectInput);
  await pool.execute(
    `INSERT INTO projects (
      external_id, company_id, branch_id, sub_branch_id, title, project_type,
      client_name, client_external_id, client_email, client_phone, status, progress,
      price, paid_amount, due_amount, payment_status, category, start_date, deadline,
      description, invoice_id, invoice_number, starred, labels_json, members_json,
      milestones_json, data_json, deleted_at
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)
    ON DUPLICATE KEY UPDATE
      company_id=VALUES(company_id), branch_id=VALUES(branch_id), sub_branch_id=VALUES(sub_branch_id),
      title=VALUES(title), project_type=VALUES(project_type), client_name=VALUES(client_name),
      client_external_id=VALUES(client_external_id), client_email=VALUES(client_email),
      client_phone=VALUES(client_phone), status=VALUES(status), progress=VALUES(progress),
      price=VALUES(price), paid_amount=VALUES(paid_amount), due_amount=VALUES(due_amount),
      payment_status=VALUES(payment_status), category=VALUES(category),
      start_date=VALUES(start_date), deadline=VALUES(deadline), description=VALUES(description),
      invoice_id=VALUES(invoice_id), invoice_number=VALUES(invoice_number), starred=VALUES(starred),
      labels_json=VALUES(labels_json), members_json=VALUES(members_json),
      milestones_json=VALUES(milestones_json), data_json=VALUES(data_json),
      deleted_at=NULL, updated_at=CURRENT_TIMESTAMP`,
    [
      row.external_id,
      row.company_id,
      row.branch_id,
      row.sub_branch_id,
      row.title,
      row.project_type,
      row.client_name,
      row.client_external_id,
      row.client_email,
      row.client_phone,
      row.status,
      row.progress,
      row.price,
      row.paid_amount,
      row.due_amount,
      row.payment_status,
      row.category,
      row.start_date,
      row.deadline,
      row.description,
      row.invoice_id,
      row.invoice_number,
      row.starred,
      row.labels_json,
      row.members_json,
      row.milestones_json,
      row.data_json,
    ]
  );
  return getProjectByExternalId(row.external_id);
}

async function softDeleteProject(externalId) {
  const [result] = await pool.execute(
    "UPDATE projects SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL",
    [String(externalId)]
  );
  return result.affectedRows > 0;
}

module.exports = {
  listProjects,
  getProjectByExternalId,
  upsertProject,
  softDeleteProject,
  rowToProject,
};
