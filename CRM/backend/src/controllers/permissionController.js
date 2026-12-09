const { successResponse, errorResponse } = require('../utils/apiResponse');
const permissionModel = require('../models/permissionModel');
const accessPermissionService = require('../services/accessPermissionService');

const permissionController = {
  async getAllPermissions(req, res) {
    try {
      const permissions = await permissionModel.getAll();
      return successResponse(res, 200, 'Permissions fetched', permissions);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async getModules(req, res) {
    try {
      // Prefer SQL modules catalog; fallback to distinct permission.module names
      let modules = [];
      try {
        modules = await accessPermissionService.listModules({
          includeInactive: String(req.query.includeInactive || '') === '1',
        });
      } catch (_) {
        modules = [];
      }
      if (!modules.length) {
        const names = await permissionModel.getModules();
        modules = names.map((name, i) => ({
          id: i + 1,
          code: String(name).toLowerCase().replace(/\s+/g, '_'),
          name,
          is_active: 1,
        }));
      }
      return successResponse(res, 200, 'Modules fetched', modules);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async getRolePermissions(req, res) {
    try {
      const permissions = await permissionModel.getRolePermissions(req.params.roleId);
      return successResponse(res, 200, 'Role permissions fetched', permissions);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async setRolePermissions(req, res) {
    try {
      const { permissionIds, granted } = req.body;
      await permissionModel.setRolePermissions(req.params.roleId, permissionIds, granted);
      return successResponse(res, 200, 'Role permissions updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async getUserPermissions(req, res) {
    try {
      const permissions = await permissionModel.getUserPermissions(req.params.userId);
      return successResponse(res, 200, 'User permissions fetched', permissions);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async setUserPermissions(req, res) {
    try {
      const { permissionIds, granted } = req.body;
      await permissionModel.setUserPermissions(req.params.userId, permissionIds, granted);
      return successResponse(res, 200, 'User permissions updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async checkPermission(req, res) {
    try {
      const { module, action, company_id, branch_id, sub_branch_id } = req.query;
      let granted = false;
      try {
        granted = await accessPermissionService.can({
          userId: req.user.id,
          roleId: req.user.role_id,
          module,
          action: action || 'view',
          companyId: company_id || req.headers['x-company-id'] || req.user?.company_id,
          branchId: branch_id || req.headers['x-branch-id'] || req.user?.branch_id,
          subBranchId:
            sub_branch_id ||
            req.headers['x-sub-branch-id'] ||
            req.user?.sub_branch_id,
        });
      } catch (_) {
        granted = await permissionModel.checkPermission(req.user.id, req.user.role_id, module, action);
      }
      return successResponse(res, 200, 'Permission check', { granted });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async createCustomRole(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id;
      const id = await permissionModel.createCustomRole({ ...req.body, company_id: companyId });
      return successResponse(res, 201, 'Custom role created', { id });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async getCustomRoles(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id;
      const roles = await permissionModel.getCustomRoles(companyId);
      return successResponse(res, 200, 'Custom roles fetched', roles);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async updateCustomRole(req, res) {
    try {
      await permissionModel.updateCustomRole(req.params.id, req.body);
      return successResponse(res, 200, 'Custom role updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },

  async deleteCustomRole(req, res) {
    try {
      await permissionModel.deleteCustomRole(req.params.id);
      return successResponse(res, 200, 'Custom role deleted');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};


// ─── Matrix-format Permission Endpoints (SQL primary, app_data dual-write) ────
const companyModulesController = {
  async getCompanyModules(req, res) {
    try {
      const companyId = req.params.companyId || req.headers['x-company-id'];
      if (!companyId) return errorResponse(res, 400, 'companyId required');
      const rows = await accessPermissionService.getCompanyModules(companyId);
      return successResponse(res, 200, 'Company modules fetched', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async saveCompanyModules(req, res) {
    try {
      const companyId = req.params.companyId;
      const enabled = req.body?.enabledModules || req.body?.modules || [];
      if (!companyId) return errorResponse(res, 400, 'companyId required');
      const rows = await accessPermissionService.saveCompanyModules(companyId, enabled);
      return successResponse(res, 200, 'Company modules saved', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async getBranchModules(req, res) {
    try {
      const branchId = req.params.branchId || req.headers['x-branch-id'];
      if (!branchId) return errorResponse(res, 400, 'branchId required');
      const rows = await accessPermissionService.getBranchModules(branchId);
      return successResponse(res, 200, 'Branch modules fetched', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async saveBranchModules(req, res) {
    try {
      const branchId = req.params.branchId;
      const enabled = req.body?.enabledModules || req.body?.modules || [];
      if (!branchId) return errorResponse(res, 400, 'branchId required');
      const rows = await accessPermissionService.saveBranchModules(branchId, enabled);
      return successResponse(res, 200, 'Branch modules saved', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async getSubBranchModules(req, res) {
    try {
      const subBranchId = req.params.subBranchId || req.headers['x-sub-branch-id'];
      if (!subBranchId) return errorResponse(res, 400, 'subBranchId required');
      const rows = await accessPermissionService.getSubBranchModules(subBranchId);
      return successResponse(res, 200, 'Sub-branch modules fetched', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async saveSubBranchModules(req, res) {
    try {
      const subBranchId = req.params.subBranchId;
      const enabled = req.body?.enabledModules || req.body?.modules || [];
      if (!subBranchId) return errorResponse(res, 400, 'subBranchId required');
      const rows = await accessPermissionService.saveSubBranchModules(subBranchId, enabled);
      return successResponse(res, 200, 'Sub-branch modules saved', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },
};

const matrixController = {
  async getRoleMatrix(req, res) {
    try {
      const roleId = req.params.roleId;
      const fromSql = await accessPermissionService.getRoleMatrixFromSql(roleId);
      if (fromSql && Object.keys(fromSql).length > 0) {
        return res.json({ status: 'success', data: fromSql, source: 'sql' });
      }
      const pool = require('../config/db');
      const key = `role_permissions_matrix_${String(roleId).toLowerCase().replace(/\s+/g, '_')}`;
      const [rows] = await pool.execute('SELECT data_json FROM app_data WHERE module_key = ?', [key]);
      if (rows.length > 0) {
        const parsed = JSON.parse(rows[0].data_json);
        return res.json({ status: 'success', data: parsed, source: 'app_data' });
      }
      return res.json({ status: 'success', data: null });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  async saveRoleMatrix(req, res) {
    try {
      const roleId = req.params.roleId;
      const { matrix } = req.body;
      if (!matrix || typeof matrix !== 'object') {
        return res.status(400).json({ status: 'error', message: 'matrix object required' });
      }

      const saved = await accessPermissionService.saveRoleMatrixToSql(roleId, matrix);
      const key = `role_permissions_matrix_${String(roleId).toLowerCase().replace(/\s+/g, '_')}`;
      await accessPermissionService.dualWriteAppData(key, matrix);

      return res.json({
        status: 'success',
        message: 'Role matrix saved to SQL (and mirrored to app_data)',
        data: saved,
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  async getUserMatrix(req, res) {
    try {
      const userId = req.params.userId;
      const fromSql = await accessPermissionService.getUserMatrixFromSql(userId);
      if (fromSql && Object.keys(fromSql).length > 0) {
        return res.json({ status: 'success', data: fromSql, source: 'sql' });
      }

      const pool = require('../config/db');
      const key = `user_permissions_matrix_${String(userId).toLowerCase().replace(/\s+|@/g, '_')}`;
      let [rows] = await pool.execute('SELECT data_json FROM app_data WHERE module_key = ?', [key]);
      if (rows.length > 0 && rows[0].data_json) {
        const parsed = JSON.parse(rows[0].data_json);
        return res.json({ status: 'success', data: parsed, source: 'app_data' });
      }

      try {
        const isNum = /^\d+$/.test(String(userId).trim());
        const [users] = isNum
          ? await pool.execute('SELECT id, email FROM users WHERE id = ? OR email = ?', [Number(userId), String(userId)])
          : await pool.execute('SELECT id, email FROM users WHERE email = ?', [String(userId)]);
        if (users.length > 0) {
          const u = users[0];
          const sqlMatrix = await accessPermissionService.getUserMatrixFromSql(u.id);
          if (sqlMatrix && Object.keys(sqlMatrix).length > 0) {
            return res.json({ status: 'success', data: sqlMatrix, source: 'sql' });
          }
          const kId = `user_permissions_matrix_${String(u.id).toLowerCase().replace(/\s+|@/g, '_')}`;
          const kEmail = `user_permissions_matrix_${String(u.email || '').toLowerCase().replace(/\s+|@/g, '_')}`;
          const [altRows] = await pool.execute('SELECT data_json FROM app_data WHERE module_key IN (?, ?)', [kId, kEmail]);
          if (altRows.length > 0 && altRows[0].data_json) {
            const parsed = JSON.parse(altRows[0].data_json);
            return res.json({ status: 'success', data: parsed, source: 'app_data' });
          }
        }
      } catch {}

      return res.json({ status: 'success', data: null });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  async saveUserMatrix(req, res) {
    try {
      const userId = req.params.userId;
      const { matrix } = req.body;
      if (!matrix || typeof matrix !== 'object') {
        return res.status(400).json({ status: 'error', message: 'matrix object required' });
      }

      const saved = await accessPermissionService.saveUserMatrixToSql(userId, matrix);
      const key = `user_permissions_matrix_${String(saved.userId).toLowerCase().replace(/\s+|@/g, '_')}`;
      await accessPermissionService.dualWriteAppData(key, matrix);

      try {
        const pool = require('../config/db');
        const [users] = await pool.execute('SELECT id, email FROM users WHERE id = ?', [saved.userId]);
        if (users[0]?.email) {
          const kEmail = `user_permissions_matrix_${String(users[0].email).toLowerCase().replace(/\s+|@/g, '_')}`;
          await accessPermissionService.dualWriteAppData(kEmail, matrix);
        }
      } catch {}

      return res.json({
        status: 'success',
        message: 'User matrix saved to SQL (and mirrored to app_data)',
        data: saved,
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },

  async getAllRoleMatrices(req, res) {
    try {
      const fromSql = await accessPermissionService.getAllRoleMatricesFromSql();
      if (fromSql && Object.keys(fromSql).length > 0) {
        return res.json({ status: 'success', data: fromSql, source: 'sql' });
      }
      const pool = require('../config/db');
      const [rows] = await pool.execute(
        "SELECT module_key, data_json FROM app_data WHERE module_key LIKE 'role_permissions_matrix_%'"
      );
      const result = {};
      for (const row of rows) {
        const rolePart = row.module_key.replace('role_permissions_matrix_', '');
        const roleName = rolePart === 'super_admin' ? 'Super Admin'
          : rolePart === 'sub_branch_admin' ? 'Sub-Branch Admin'
          : rolePart.charAt(0).toUpperCase() + rolePart.slice(1);
        try { result[roleName] = JSON.parse(row.data_json); } catch {}
      }
      return res.json({ status: 'success', data: result, source: 'app_data' });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  },
};

module.exports = { permissionController, matrixController, companyModulesController };
