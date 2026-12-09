const express = require('express');
const router = express.Router();
const { authenticate, requireRole } = require('../middlewares/authMiddleware');
const { permissionController, matrixController, companyModulesController } = require('../controllers/permissionController');

router.use(authenticate);

// ─── Standard permission rows (permission_id based) ──────────────────────────
router.get('/permissions', permissionController.getAllPermissions);
router.get('/modules', permissionController.getModules);
router.get('/check', permissionController.checkPermission);
router.get('/companies/:companyId/modules', companyModulesController.getCompanyModules);
router.put('/companies/:companyId/modules', requireRole(1, 2), companyModulesController.saveCompanyModules);
router.get('/branches/:branchId/modules', companyModulesController.getBranchModules);
router.put('/branches/:branchId/modules', requireRole(1, 2), companyModulesController.saveBranchModules);
router.get('/sub-branches/:subBranchId/modules', companyModulesController.getSubBranchModules);
router.put('/sub-branches/:subBranchId/modules', requireRole(1, 2), companyModulesController.saveSubBranchModules);
router.get('/roles/:roleId', permissionController.getRolePermissions);
router.put('/roles/:roleId', requireRole(1, 2), permissionController.setRolePermissions);
router.get('/users/:userId', permissionController.getUserPermissions);
router.put('/users/:userId', requireRole(1, 2), permissionController.setUserPermissions);

// ─── Custom roles ─────────────────────────────────────────────────────────────
router.get('/custom-roles', permissionController.getCustomRoles);
router.post('/custom-roles', requireRole(1, 2), permissionController.createCustomRole);
router.put('/custom-roles/:id', requireRole(1, 2), permissionController.updateCustomRole);
router.delete('/custom-roles/:id', requireRole(1, 2), permissionController.deleteCustomRole);

// ─── Matrix-format permission storage (module: { view, add, edit, delete }) ──
router.get('/matrices', matrixController.getAllRoleMatrices);
router.get('/roles/:roleId/matrix', matrixController.getRoleMatrix);
router.put('/roles/:roleId/matrix', requireRole(1, 2), matrixController.saveRoleMatrix);
router.post('/roles/:roleId/matrix', requireRole(1, 2), matrixController.saveRoleMatrix);
router.get('/users/:userId/matrix', matrixController.getUserMatrix);
router.put('/users/:userId/matrix', requireRole(1, 2), matrixController.saveUserMatrix);
router.post('/users/:userId/matrix', requireRole(1, 2), matrixController.saveUserMatrix);

module.exports = router;
