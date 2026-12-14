/**
 * CRUD for entity-scoped detail tabs:
 * notes, comments, timesheets, expenses, milestones
 * Keyed by entity_type + entity_id (project | digital_marketing)
 */
const pool = require("../config/db")

const TABLES = {
  notes: {
    table: "notes",
    fields: ["title", "body", "created_by"],
    defaults: { title: "" },
  },
  comments: {
    table: "comments",
    fields: ["text", "created_by"],
    defaults: {},
  },
  timesheets: {
    table: "timesheets",
    fields: ["date", "hours", "description", "user_id", "created_by", "status"],
    defaults: { hours: 0, status: "pending" },
  },
  expenses: {
    table: "expenses",
    fields: ["title", "amount", "category", "date", "created_by", "status"],
    defaults: { amount: 0, status: "pending" },
  },
  milestones: {
    table: "milestones",
    fields: ["title", "description", "due_date", "status", "sort_order", "created_by"],
    defaults: { status: "Pending", sort_order: 0 },
  },
}

function rowToItem(kind, row) {
  if (!row) return null
  const base = {
    id: String(row.id),
    companyId: row.company_id,
    branchId: row.branch_id || undefined,
    subBranchId: row.sub_branch_id || undefined,
    entityType: row.entity_type,
    entityId: String(row.entity_id),
    createdBy: row.created_by || undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
  if (kind === "notes") {
    return { ...base, title: row.title || "", body: row.body || "" }
  }
  if (kind === "comments") {
    return { ...base, text: row.text || "" }
  }
  if (kind === "timesheets") {
    return {
      ...base,
      date: row.date,
      hours: row.hours != null ? Number(row.hours) : 0,
      description: row.description || "",
      userId: row.user_id || undefined,
      status: row.status || "pending",
    }
  }
  if (kind === "expenses") {
    return {
      ...base,
      title: row.title || "",
      amount: row.amount != null ? Number(row.amount) : 0,
      category: row.category || "",
      date: row.date,
      status: row.status || "pending",
    }
  }
  if (kind === "milestones") {
    return {
      ...base,
      title: row.title || "",
      description: row.description || "",
      dueDate: row.due_date || "",
      status: row.status || "Pending",
      sortOrder: row.sort_order != null ? Number(row.sort_order) : 0,
    }
  }
  return base
}

async function listByEntity(kind, { entityType, entityId, companyId, branchId, subBranchId }) {
  const meta = TABLES[kind]
  if (!meta) throw new Error(`Unknown kind: ${kind}`)
  const params = [String(entityType), String(entityId)]
  let sql = `SELECT * FROM ${meta.table} WHERE deleted_at IS NULL AND entity_type = ? AND entity_id = ?`
  if (companyId && companyId !== "all") {
    sql += " AND company_id = ?"
    params.push(String(companyId))
  }
  if (branchId && branchId !== "all") {
    sql += " AND branch_id = ?"
    params.push(String(branchId))
  }
  if (subBranchId && subBranchId !== "all") {
    sql += " AND sub_branch_id = ?"
    params.push(String(subBranchId))
  }
  sql += kind === "milestones" ? " ORDER BY sort_order ASC, id ASC" : " ORDER BY id DESC"
  const [rows] = await pool.execute(sql, params)
  return (rows || []).map((r) => rowToItem(kind, r))
}

async function getById(kind, id) {
  const meta = TABLES[kind]
  const [rows] = await pool.execute(
    `SELECT * FROM ${meta.table} WHERE id = ? AND deleted_at IS NULL LIMIT 1`,
    [id]
  )
  return rowToItem(kind, rows[0])
}

async function create(kind, payload) {
  const meta = TABLES[kind]
  if (!meta) throw new Error(`Unknown kind: ${kind}`)
  if (!payload.entityType || !payload.entityId) throw new Error("entityType and entityId required")

  const companyId = payload.companyId || "tech"
  const cols = ["company_id", "branch_id", "sub_branch_id", "entity_type", "entity_id"]
  const vals = [
    companyId,
    payload.branchId || null,
    payload.subBranchId || null,
    String(payload.entityType),
    String(payload.entityId),
  ]

  for (const f of meta.fields) {
    cols.push(f)
    const camel = f.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
    let v = payload[camel] !== undefined ? payload[camel] : payload[f]
    if (v === undefined) v = meta.defaults[f] !== undefined ? meta.defaults[f] : null
    vals.push(v)
  }

  const placeholders = cols.map(() => "?").join(",")
  const [result] = await pool.execute(
    `INSERT INTO ${meta.table} (${cols.join(",")}) VALUES (${placeholders})`,
    vals
  )
  return getById(kind, result.insertId)
}

async function update(kind, id, payload) {
  const meta = TABLES[kind]
  const sets = []
  const vals = []
  for (const f of meta.fields) {
    const camel = f.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
    if (payload[camel] !== undefined || payload[f] !== undefined) {
      sets.push(`${f} = ?`)
      vals.push(payload[camel] !== undefined ? payload[camel] : payload[f])
    }
  }
  if (payload.branchId !== undefined) {
    sets.push("branch_id = ?")
    vals.push(payload.branchId || null)
  }
  if (payload.subBranchId !== undefined) {
    sets.push("sub_branch_id = ?")
    vals.push(payload.subBranchId || null)
  }
  if (sets.length === 0) return getById(kind, id)
  vals.push(id)
  await pool.execute(`UPDATE ${meta.table} SET ${sets.join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND deleted_at IS NULL`, vals)
  return getById(kind, id)
}

async function softDelete(kind, id) {
  const meta = TABLES[kind]
  const [result] = await pool.execute(
    `UPDATE ${meta.table} SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL`,
    [id]
  )
  return result.affectedRows > 0
}

/** Tasks filtered by entity_type + entity_id (with source fallback) */
async function listTasksForEntity({ entityType, entityId, companyId }) {
  const params = []
  let sql = `SELECT * FROM tasks WHERE deleted_at IS NULL AND (
    (entity_type = ? AND entity_id = ?)
    OR (source = ? AND source_id = ?)
  )`
  params.push(String(entityType), String(entityId), String(entityType), String(entityId))
  if (companyId && companyId !== "all") {
    sql += " AND company_id = ?"
    params.push(String(companyId))
  }
  sql += " ORDER BY id DESC"
  const [rows] = await pool.execute(sql, params)
  return (rows || []).map((row) => ({
    id: String(row.external_id || row.id),
    sqlId: row.id,
    title: row.title,
    status: row.status || "To do",
    priority: row.priority || "Normal",
    startDate: row.start_date,
    deadline: row.deadline,
    description: row.description,
    assignedTo: row.assigned_to,
    projectName: row.project_name,
    relatedTo: row.related_to,
    source: row.source,
    sourceId: row.source_id,
    entityType: row.entity_type || undefined,
    entityId: row.entity_id || undefined,
    companyId: row.company_id,
    milestone: row.milestone,
  }))
}

async function createTaskForEntity(payload) {
  const externalId = payload.id || `tsk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  await pool.execute(
    `INSERT INTO tasks (
      external_id, company_id, branch_id, sub_branch_id, title, status, priority,
      start_date, deadline, description, source, source_id, source_name,
      entity_type, entity_id, related_to, project_name, assigned_to, deleted_at
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NULL)
    ON DUPLICATE KEY UPDATE
      title=VALUES(title), status=VALUES(status), priority=VALUES(priority),
      start_date=VALUES(start_date), deadline=VALUES(deadline), description=VALUES(description),
      entity_type=VALUES(entity_type), entity_id=VALUES(entity_id),
      related_to=VALUES(related_to), project_name=VALUES(project_name),
      assigned_to=VALUES(assigned_to), deleted_at=NULL, updated_at=CURRENT_TIMESTAMP`,
    [
      externalId,
      payload.companyId || "tech",
      payload.branchId || null,
      payload.subBranchId || null,
      payload.title || "Task",
      payload.status || "To do",
      payload.priority || "Normal",
      payload.startDate || null,
      payload.deadline || null,
      payload.description || null,
      payload.entityType || "project",
      String(payload.entityId),
      payload.entityTitle || null,
      payload.entityType || "project",
      String(payload.entityId),
      payload.entityTitle || null,
      payload.entityTitle || null,
      payload.assignedTo || null,
    ]
  )
  const list = await listTasksForEntity({
    entityType: payload.entityType,
    entityId: payload.entityId,
    companyId: payload.companyId,
  })
  return list.find((t) => t.id === externalId) || list[0]
}

async function updateTaskForEntity(externalId, payload) {
  const sets = []
  const vals = []
  const map = {
    title: "title",
    status: "status",
    priority: "priority",
    startDate: "start_date",
    deadline: "deadline",
    description: "description",
    assignedTo: "assigned_to",
  }
  for (const [k, col] of Object.entries(map)) {
    if (payload[k] !== undefined) {
      sets.push(`${col} = ?`)
      vals.push(payload[k])
    }
  }
  if (payload.entityType !== undefined) {
    sets.push("entity_type = ?")
    vals.push(payload.entityType)
  }
  if (payload.entityId !== undefined) {
    sets.push("entity_id = ?")
    vals.push(String(payload.entityId))
  }
  if (sets.length === 0) return null
  vals.push(String(externalId))
  await pool.execute(
    `UPDATE tasks SET ${sets.join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE external_id = ? AND deleted_at IS NULL`,
    vals
  )
  const [rows] = await pool.execute(
    `SELECT * FROM tasks WHERE external_id = ? AND deleted_at IS NULL LIMIT 1`,
    [String(externalId)]
  )
  const row = rows[0]
  if (!row) return null
  return {
    id: String(row.external_id),
    title: row.title,
    status: row.status,
    priority: row.priority,
    startDate: row.start_date,
    deadline: row.deadline,
    description: row.description,
    entityType: row.entity_type,
    entityId: row.entity_id,
    companyId: row.company_id,
  }
}

async function softDeleteTask(externalId) {
  const [result] = await pool.execute(
    `UPDATE tasks SET deleted_at = NOW() WHERE external_id = ? AND deleted_at IS NULL`,
    [String(externalId)]
  )
  return result.affectedRows > 0
}

module.exports = {
  TABLES,
  listByEntity,
  getById,
  create,
  update,
  softDelete,
  listTasksForEntity,
  createTaskForEntity,
  updateTaskForEntity,
  softDeleteTask,
  rowToItem,
}
