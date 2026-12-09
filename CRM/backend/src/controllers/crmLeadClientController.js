const service = require("../services/crmLeadClientService");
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

// ── Leads ──────────────────────────────────────────────────────────────────

async function listLeads(req, res, next) {
  try {
    const scope = scopeFromReq(req);
    const rows = await service.listLeads(scope);
    return successResponse(res, 200, "Leads fetched", rows);
  } catch (err) {
    next(err);
  }
}

async function getLead(req, res, next) {
  try {
    const row = await service.getLeadByExternalId(req.params.id);
    if (!row) return errorResponse(res, 404, "Lead not found");
    return successResponse(res, 200, "Lead fetched", row);
  } catch (err) {
    next(err);
  }
}

async function upsertLead(req, res, next) {
  try {
    const payload = { ...(req.body || {}) };
    if (!payload.id && req.params.id) payload.id = req.params.id;
    if (!payload.id) {
      payload.id = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    }
    const scope = scopeFromReq(req);
    if (!payload.companyId) payload.companyId = scope.companyId || "tech";
    if (!payload.branchId && scope.branchId) payload.branchId = scope.branchId;
    if (!payload.subBranchId && scope.subBranchId) payload.subBranchId = scope.subBranchId;

    const saved = await service.upsertLead(payload);
    return successResponse(res, 200, "Lead saved", saved);
  } catch (err) {
    next(err);
  }
}

async function deleteLead(req, res, next) {
  try {
    const ok = await service.softDeleteLead(req.params.id);
    if (!ok) return errorResponse(res, 404, "Lead not found");
    return successResponse(res, 200, "Lead deleted", { id: req.params.id });
  } catch (err) {
    next(err);
  }
}

// ── Clients ────────────────────────────────────────────────────────────────

async function listClients(req, res, next) {
  try {
    const scope = scopeFromReq(req);
    const rows = await service.listClients(scope);
    return successResponse(res, 200, "Clients fetched", rows);
  } catch (err) {
    next(err);
  }
}

async function getClient(req, res, next) {
  try {
    const row = await service.getClientByExternalId(req.params.id);
    if (!row) return errorResponse(res, 404, "Client not found");
    return successResponse(res, 200, "Client fetched", row);
  } catch (err) {
    next(err);
  }
}

async function upsertClient(req, res, next) {
  try {
    const payload = { ...(req.body || {}) };
    if (!payload.id && req.params.id) payload.id = req.params.id;
    if (!payload.id) {
      payload.id = `cli_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    }
    const scope = scopeFromReq(req);
    if (!payload.companyId) payload.companyId = scope.companyId || "tech";
    if (!payload.branchId && scope.branchId) payload.branchId = scope.branchId;
    if (!payload.subBranchId && scope.subBranchId) payload.subBranchId = scope.subBranchId;

    const saved = await service.upsertClient(payload);
    return successResponse(res, 200, "Client saved", saved);
  } catch (err) {
    next(err);
  }
}

async function deleteClient(req, res, next) {
  try {
    const ok = await service.softDeleteClient(req.params.id);
    if (!ok) return errorResponse(res, 404, "Client not found");
    return successResponse(res, 200, "Client deleted", { id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listLeads,
  getLead,
  upsertLead,
  deleteLead,
  listClients,
  getClient,
  upsertClient,
  deleteClient,
};
