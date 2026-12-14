const service = require("../services/crmEntityTabService")
const { successResponse, errorResponse } = require("../utils/apiResponse")

const KINDS = ["notes", "comments", "timesheets", "expenses", "milestones"]

function scope(req) {
  const q = req.query || {}
  const body = req.body || {}
  return {
    companyId: q.companyId || body.companyId || req.headers["x-company-id"] || req.user?.company_id || req.user?.companyId || null,
    branchId: q.branchId || body.branchId || req.headers["x-branch-id"] || null,
    subBranchId: q.subBranchId || body.subBranchId || req.headers["x-sub-branch-id"] || null,
    entityType: q.entityType || q.entity_type || body.entityType || body.entity_type,
    entityId: q.entityId || q.entity_id || body.entityId || body.entity_id,
  }
}

function makeHandlers(kind) {
  return {
    list: async (req, res, next) => {
      try {
        const s = scope(req)
        if (!s.entityType || !s.entityId) {
          return errorResponse(res, 400, "entityType and entityId are required")
        }
        const rows = await service.listByEntity(kind, s)
        return successResponse(res, 200, `${kind} fetched`, rows)
      } catch (err) {
        next(err)
      }
    },
    get: async (req, res, next) => {
      try {
        const row = await service.getById(kind, req.params.id)
        if (!row) return errorResponse(res, 404, `${kind} not found`)
        return successResponse(res, 200, `${kind} fetched`, row)
      } catch (err) {
        next(err)
      }
    },
    create: async (req, res, next) => {
      try {
        const s = scope(req)
        const payload = {
          ...(req.body || {}),
          companyId: (req.body || {}).companyId || s.companyId || "tech",
          branchId: (req.body || {}).branchId || s.branchId,
          subBranchId: (req.body || {}).subBranchId || s.subBranchId,
          entityType: (req.body || {}).entityType || s.entityType,
          entityId: (req.body || {}).entityId || s.entityId,
          createdBy:
            (req.body || {}).createdBy ||
            req.user?.full_name ||
            req.user?.name ||
            String(req.user?.id || ""),
        }
        if (!payload.entityType || !payload.entityId) {
          return errorResponse(res, 400, "entityType and entityId are required")
        }
        const saved = await service.create(kind, payload)
        return successResponse(res, 201, `${kind} created`, saved)
      } catch (err) {
        next(err)
      }
    },
    update: async (req, res, next) => {
      try {
        const saved = await service.update(kind, req.params.id, req.body || {})
        if (!saved) return errorResponse(res, 404, `${kind} not found`)
        return successResponse(res, 200, `${kind} updated`, saved)
      } catch (err) {
        next(err)
      }
    },
    remove: async (req, res, next) => {
      try {
        const ok = await service.softDelete(kind, req.params.id)
        if (!ok) return errorResponse(res, 404, `${kind} not found`)
        return successResponse(res, 200, `${kind} deleted`, { id: req.params.id })
      } catch (err) {
        next(err)
      }
    },
  }
}

const notes = makeHandlers("notes")
const comments = makeHandlers("comments")
const timesheets = makeHandlers("timesheets")
const expenses = makeHandlers("expenses")
const milestones = makeHandlers("milestones")

async function listTasks(req, res, next) {
  try {
    const s = scope(req)
    if (!s.entityType || !s.entityId) {
      return errorResponse(res, 400, "entityType and entityId are required")
    }
    const rows = await service.listTasksForEntity(s)
    return successResponse(res, 200, "Tasks fetched", rows)
  } catch (err) {
    next(err)
  }
}

async function createTask(req, res, next) {
  try {
    const s = scope(req)
    const payload = {
      ...(req.body || {}),
      companyId: (req.body || {}).companyId || s.companyId || "tech",
      branchId: (req.body || {}).branchId || s.branchId,
      subBranchId: (req.body || {}).subBranchId || s.subBranchId,
      entityType: (req.body || {}).entityType || s.entityType,
      entityId: (req.body || {}).entityId || s.entityId,
    }
    if (!payload.entityType || !payload.entityId) {
      return errorResponse(res, 400, "entityType and entityId are required")
    }
    const saved = await service.createTaskForEntity(payload)
    return successResponse(res, 201, "Task created", saved)
  } catch (err) {
    next(err)
  }
}

async function updateTask(req, res, next) {
  try {
    const saved = await service.updateTaskForEntity(req.params.id, req.body || {})
    if (!saved) return errorResponse(res, 404, "Task not found")
    return successResponse(res, 200, "Task updated", saved)
  } catch (err) {
    next(err)
  }
}

async function deleteTask(req, res, next) {
  try {
    const ok = await service.softDeleteTask(req.params.id)
    if (!ok) return errorResponse(res, 404, "Task not found")
    return successResponse(res, 200, "Task deleted", { id: req.params.id })
  } catch (err) {
    next(err)
  }
}

module.exports = {
  KINDS,
  notes,
  comments,
  timesheets,
  expenses,
  milestones,
  listTasks,
  createTask,
  updateTask,
  deleteTask,
}
