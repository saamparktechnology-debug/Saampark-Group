const service = require("../services/crmProjectService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

function scopeFromReq(req) {
  const q = req.query || {};
  const body = req.body || {};
  const userRoleId = Number(req.user?.role_id);
  const userRole = String(req.user?.role || req.user?.role_name || "").toLowerCase();
  const isSuperAdmin = userRoleId === 1 || userRole.includes("super");

  let companyId =
    q.companyId ||
    q.company_id ||
    body.companyId ||
    req.headers["x-company-id"] ||
    req.companyId ||
    null;
  let branchId =
    q.branchId ||
    q.branch_id ||
    body.branchId ||
    req.headers["x-branch-id"] ||
    null;
  let subBranchId =
    q.subBranchId ||
    q.sub_branch_id ||
    body.subBranchId ||
    req.headers["x-sub-branch-id"] ||
    null;

  if (!isSuperAdmin) {
    companyId =
      req.user?.company_id ||
      req.user?.companyId ||
      (Array.isArray(req.user?.companyIds) ? req.user.companyIds[0] : null) ||
      companyId;
    branchId = req.user?.branch_id || req.user?.branchId || branchId;
    subBranchId = req.user?.sub_branch_id || req.user?.subBranchId || subBranchId;
  }

  return { companyId, branchId, subBranchId, isSuperAdmin };
}

async function listProjects(req, res, next) {
  try {
    const scope = scopeFromReq(req);
    const rows = await service.listProjects(scope);
    return successResponse(res, 200, "Projects fetched", rows);
  } catch (err) {
    next(err);
  }
}

async function getProject(req, res, next) {
  try {
    const row = await service.getProjectByExternalId(req.params.id);
    if (!row) return errorResponse(res, 404, "Project not found");
    return successResponse(res, 200, "Project fetched", row);
  } catch (err) {
    next(err);
  }
}

async function upsertProject(req, res, next) {
  try {
    const payload = { ...(req.body || {}) };
    if (!payload.id && req.params.id) payload.id = req.params.id;
    if (!payload.id) {
      payload.id = `prj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    }
    const scope = scopeFromReq(req);
    if (!payload.companyId) payload.companyId = scope.companyId || "tech";
    if (!payload.branchId && scope.branchId) payload.branchId = scope.branchId;
    if (!payload.subBranchId && scope.subBranchId) payload.subBranchId = scope.subBranchId;

    const saved = await service.upsertProject(payload);
    return successResponse(res, 200, "Project saved", saved);
  } catch (err) {
    next(err);
  }
}

async function deleteProject(req, res, next) {
  try {
    const ok = await service.softDeleteProject(req.params.id);
    if (!ok) return errorResponse(res, 404, "Project not found");
    return successResponse(res, 200, "Project deleted", { id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listProjects,
  getProject,
  upsertProject,
  deleteProject,
};
