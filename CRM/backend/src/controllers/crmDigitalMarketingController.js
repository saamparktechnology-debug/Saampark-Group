const service = require("../services/crmDigitalMarketingService");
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

async function listCampaigns(req, res, next) {
  try {
    const scope = scopeFromReq(req);
    const rows = await service.listCampaigns(scope);
    return successResponse(res, 200, "Digital marketing campaigns fetched", rows);
  } catch (err) {
    next(err);
  }
}

async function getCampaign(req, res, next) {
  try {
    const row = await service.getCampaignByExternalId(req.params.id);
    if (!row) return errorResponse(res, 404, "Digital marketing campaign not found");
    return successResponse(res, 200, "Digital marketing campaign fetched", row);
  } catch (err) {
    next(err);
  }
}

async function upsertCampaign(req, res, next) {
  try {
    const payload = { ...(req.body || {}) };
    if (!payload.id && req.params.id) payload.id = req.params.id;
    if (!payload.id) {
      payload.id = `dm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    }
    const scope = scopeFromReq(req);
    if (!payload.companyId) payload.companyId = scope.companyId || "tech";
    if (!payload.branchId && scope.branchId) payload.branchId = scope.branchId;
    if (!payload.subBranchId && scope.subBranchId) payload.subBranchId = scope.subBranchId;

    const saved = await service.upsertCampaign(payload);
    return successResponse(res, 200, "Digital marketing campaign saved", saved);
  } catch (err) {
    next(err);
  }
}

async function deleteCampaign(req, res, next) {
  try {
    const ok = await service.softDeleteCampaign(req.params.id);
    if (!ok) return errorResponse(res, 404, "Digital marketing campaign not found");
    return successResponse(res, 200, "Digital marketing campaign deleted", { id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listCampaigns,
  getCampaign,
  upsertCampaign,
  deleteCampaign,
};
