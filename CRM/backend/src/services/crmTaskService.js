/**
 * CRM Tasks SQL source of truth (company / branch / sub-branch scoped).
 * No app_data dual-write — frontend uses /api/v1/crm/tasks only.
 */
const pool = require("../config/db");
const { resolveCompanySlug } = require("./crmLeadClientService");

const TASK_COLUMN_KEYS = new Set([
  "id",
  "title",
  "startDate",
  "deadline",
  "dueTime",
  "source",
  "sourceId",
  "sourceName",
  "milestone",
  "relatedTo",
  "assignedTo",
  "assignedToAvatar",
  "assignedToEmail",
  "assignedToId",
  "collaborators",
  "status",
  "priority",
  "priorityIcon",
  "labels",
  "points",
  "description",
  "isRecurring",
  "companyId",
  "branchId",
  "branchName",
  "branchCode",
  "subBranchId",
  "subBranchName",
  "subBranchCode",
  "client",
  "clientEmail",
  "createdBy",
  "createdByEmail",
  "createdAt",
  "projectName",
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

function rowToTask(row) {
  if (!row) return null;
  const extra = parseJson(row.data_json, {}) || {};
  const labels = parseJson(row.labels_json, extra.labels || []) || [];
  const createdAt =
    extra.createdAt ||
    (row.created_at ? new Date(row.created_at).toISOString() : undefined);

  return {
    ...extra,
    id: String(row.external_id),
    title: row.title || extra.title || "Task",
    startDate: row.start_date || extra.startDate || undefined,
    deadline: row.deadline || extra.deadline || "None",
    dueTime: row.due_time || extra.dueTime || undefined,
    source: row.source || extra.source || undefined,
    sourceId: row.source_id || extra.sourceId || undefined,
    sourceName: row.source_name || extra.sourceName || undefined,
    milestone: row.milestone || extra.milestone || undefined,
    relatedTo: row.related_to || extra.relatedTo || undefined,
    assignedTo: row.assigned_to || extra.assignedTo || "Team",
    assignedToId: row.assigned_to_id || extra.assignedToId || undefined,
    assignedToEmail: row.assigned_to_email || extra.assignedToEmail || undefined,
    assignedToAvatar: extra.assignedToAvatar,
    collaborators: row.collaborators || extra.collaborators || undefined,
    status: row.status || extra.status || "To do",
    priority: row.priority || extra.priority || "Normal",
    priorityIcon: extra.priorityIcon,
    labels: Array.isArray(labels) ? labels : [],
    points: row.points || extra.points || undefined,
    description: row.description || extra.description || undefined,
    isRecurring: row.is_recurring === 1 || row.is_recurring === true || !!extra.isRecurring,
    companyId: row.company_id || extra.companyId,
    branchId: row.branch_id || extra.branchId || undefined,
    branchName: extra.branchName,
    branchCode: extra.branchCode,
    subBranchId: row.sub_branch_id || extra.subBranchId || undefined,
    subBranchName: extra.subBranchName,
    subBranchCode: extra.subBranchCode,
    client: row.client_name || extra.client || undefined,
    clientEmail: row.client_email || extra.clientEmail || undefined,
    projectName: row.project_name || extra.projectName || undefined,
    createdBy: extra.createdBy,
    createdByEmail: extra.createdByEmail,
    createdAt,
  };
}

async function taskToRow(task) {
  const companyId = (await resolveCompanySlug(task.companyId)) || "tech";
  const extra = splitExtra(task, TASK_COLUMN_KEYS);
  // Keep display helpers that are not dedicated columns
  extra.assignedToAvatar = task.assignedToAvatar;
  extra.priorityIcon = task.priorityIcon;
  extra.branchName = task.branchName;
  extra.branchCode = task.branchCode;
  extra.subBranchName = task.subBranchName;
  extra.subBranchCode = task.subBranchCode;
  extra.createdBy = task.createdBy;
  extra.createdByEmail = task.createdByEmail;
  extra.createdAt = task.createdAt;

  return {
    external_id: String(task.id),
    company_id: companyId,
    branch_id: task.branchId ? String(task.branchId) : null,
    sub_branch_id: task.subBranchId ? String(task.subBranchId) : null,
    title: task.title || "Task",
    status: task.status || "To do",
    priority: task.priority || "Normal",
    start_date: task.startDate != null ? String(task.startDate) : null,
    deadline: task.deadline != null ? String(task.deadline) : null,
    due_time: task.dueTime != null ? String(task.dueTime) : null,
    source: task.source || null,
    source_id: task.sourceId ? String(task.sourceId) : null,
    source_name: task.sourceName || null,
    milestone: task.milestone || null,
    related_to: task.relatedTo || null,
    assigned_to: task.assignedTo ? String(task.assignedTo) : null,
    assigned_to_id: task.assignedToId ? String(task.assignedToId) : null,
    assigned_to_email: task.assignedToEmail || null,
    collaborators: task.collaborators != null ? String(task.collaborators) : null,
    labels_json: JSON.stringify(Array.isArray(task.labels) ? task.labels : []),
    points: task.points || null,
    description: task.description || null,
    is_recurring: task.isRecurring ? 1 : 0,
    client_name: task.client || null,
    client_email: task.clientEmail || null,
    project_name: task.projectName || null,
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

async function listTasks(filters = {}) {
  const rawComp = filters.companyId;
  const params = [];
  let query = "SELECT * FROM tasks WHERE deleted_at IS NULL";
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
  return (rows || []).map(rowToTask);
}

async function getTaskByExternalId(externalId) {
  const [rows] = await pool.execute(
    "SELECT * FROM tasks WHERE external_id = ? AND deleted_at IS NULL LIMIT 1",
    [String(externalId)]
  );
  return rowToTask(rows[0]);
}

async function upsertTask(taskInput) {
  const row = await taskToRow(taskInput);
  await pool.execute(
    `INSERT INTO tasks (
      external_id, company_id, branch_id, sub_branch_id, title, status, priority,
      start_date, deadline, due_time, source, source_id, source_name, milestone,
      related_to, assigned_to, assigned_to_id, assigned_to_email, collaborators,
      labels_json, points, description, is_recurring, client_name, client_email,
      project_name, data_json, deleted_at
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)
    ON DUPLICATE KEY UPDATE
      company_id=VALUES(company_id), branch_id=VALUES(branch_id), sub_branch_id=VALUES(sub_branch_id),
      title=VALUES(title), status=VALUES(status), priority=VALUES(priority),
      start_date=VALUES(start_date), deadline=VALUES(deadline), due_time=VALUES(due_time),
      source=VALUES(source), source_id=VALUES(source_id), source_name=VALUES(source_name),
      milestone=VALUES(milestone), related_to=VALUES(related_to), assigned_to=VALUES(assigned_to),
      assigned_to_id=VALUES(assigned_to_id), assigned_to_email=VALUES(assigned_to_email),
      collaborators=VALUES(collaborators), labels_json=VALUES(labels_json), points=VALUES(points),
      description=VALUES(description), is_recurring=VALUES(is_recurring),
      client_name=VALUES(client_name), client_email=VALUES(client_email),
      project_name=VALUES(project_name), data_json=VALUES(data_json),
      deleted_at=NULL, updated_at=CURRENT_TIMESTAMP`,
    [
      row.external_id,
      row.company_id,
      row.branch_id,
      row.sub_branch_id,
      row.title,
      row.status,
      row.priority,
      row.start_date,
      row.deadline,
      row.due_time,
      row.source,
      row.source_id,
      row.source_name,
      row.milestone,
      row.related_to,
      row.assigned_to,
      row.assigned_to_id,
      row.assigned_to_email,
      row.collaborators,
      row.labels_json,
      row.points,
      row.description,
      row.is_recurring,
      row.client_name,
      row.client_email,
      row.project_name,
      row.data_json,
    ]
  );
  return getTaskByExternalId(row.external_id);
}

async function softDeleteTask(externalId) {
  const [result] = await pool.execute(
    "UPDATE tasks SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL",
    [String(externalId)]
  );
  return result.affectedRows > 0;
}

module.exports = {
  listTasks,
  getTaskByExternalId,
  upsertTask,
  softDeleteTask,
  rowToTask,
  appendScopeFilters,
};
