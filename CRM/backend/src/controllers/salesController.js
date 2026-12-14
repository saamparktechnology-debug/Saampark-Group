const { successResponse, errorResponse } = require('../utils/apiResponse');
const { quotationModel, estimateModel, salesOrderModel, paymentModel, creditNoteModel, debitNoteModel } = require('../models/salesModel');
const invoiceModel = require('../models/invoiceModel');

const quotationController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const { status, page, limit } = req.query;
      const branchId = req.headers['x-branch-id'] || req.query.branch_id || req.user?.branch_id;
      const result = await quotationModel.findByCompany(companyId, { status, branch_id: branchId, page: parseInt(page) || 1, limit: parseInt(limit) || 50 });
      return successResponse(res, 200, 'Quotations fetched', result);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async getById(req, res) {
    try {
      const quote = await quotationModel.findById(req.params.id);
      if (!quote) return errorResponse(res, 404, 'Quotation not found');
      return successResponse(res, 200, 'Quotation fetched', quote);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id || req.body?.companyId || 'tech';
      let num = req.body.number || req.body.quotation_number;
      if (!num) {
        try {
          const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM quotations WHERE company_id = ?', [companyId]);
          num = `QT-${new Date().getFullYear()}-${String((count[0]?.cnt || 0) + 1).padStart(3, '0')}`;
        } catch {
          num = `QT-${Date.now().toString().slice(-6)}`;
        }
      }
      const quoteData = { ...req.body, company_id: companyId, quotation_number: num, number: num, created_by: req.user?.id };
      const id = await quotationModel.create(quoteData);
      return successResponse(res, 201, 'Quotation created', { id, quotation_number: num, quotation: { ...quoteData, id } });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async update(req, res) {
    try {
      await quotationModel.update(req.params.id, req.body);
      return successResponse(res, 200, 'Quotation updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async delete(req, res) {
    try {
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase().trim();
      if (userRole.includes('client')) {
        return errorResponse(res, 403, 'Clients are not permitted to delete quotations');
      }
      await quotationModel.delete(req.params.id);
      return successResponse(res, 200, 'Quotation deleted');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async convertToInvoice(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const invoiceId = await quotationModel.convertToInvoice(req.params.id, companyId);
      return successResponse(res, 200, 'Converted to invoice', { invoiceId });
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};

const estimateController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const { status, page, limit } = req.query;
      const branchId = req.headers['x-branch-id'] || req.query.branch_id || req.user?.branch_id;
      const result = await estimateModel.findByCompany(companyId, { status, branch_id: branchId, page: parseInt(page) || 1, limit: parseInt(limit) || 50 });
      return successResponse(res, 200, 'Estimates fetched', result);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async getById(req, res) {
    try {
      const est = await estimateModel.findById(req.params.id);
      if (!est) return errorResponse(res, 404, 'Estimate not found');
      return successResponse(res, 200, 'Estimate fetched', est);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id || req.body?.companyId || 'tech';
      let num = req.body.number || req.body.estimate_number;
      if (!num) {
        try {
          const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM estimates WHERE company_id = ?', [companyId]);
          num = `EST-${new Date().getFullYear()}-${String((count[0]?.cnt || 0) + 1).padStart(3, '0')}`;
        } catch {
          num = `EST-${Date.now().toString().slice(-6)}`;
        }
      }
      const estData = { ...req.body, company_id: companyId, estimate_number: num, number: num, created_by: req.user?.id };
      const id = await estimateModel.create(estData);
      return successResponse(res, 201, 'Estimate created', { id, estimate_number: num, estimate: { ...estData, id } });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async update(req, res) {
    try {
      await estimateModel.update(req.params.id, req.body);
      return successResponse(res, 200, 'Estimate updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async delete(req, res) {
    try {
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase().trim();
      if (userRole.includes('client')) {
        return errorResponse(res, 403, 'Clients are not permitted to delete estimates');
      }
      await estimateModel.delete(req.params.id);
      return successResponse(res, 200, 'Estimate deleted');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};

const salesOrderController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const { status, page, limit } = req.query;
      const branchId = req.headers['x-branch-id'] || req.query.branch_id || req.user?.branch_id;
      const result = await salesOrderModel.findByCompany(companyId, { status, branch_id: branchId, page: parseInt(page) || 1, limit: parseInt(limit) || 50 });
      return successResponse(res, 200, 'Sales orders fetched', result);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async getById(req, res) {
    try {
      const so = await salesOrderModel.findById(req.params.id);
      if (!so) return errorResponse(res, 404, 'Sales order not found');
      return successResponse(res, 200, 'Sales order fetched', so);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM sales_orders WHERE company_id = ?', [companyId]);
      const num = `SO-${new Date().getFullYear()}-${String(count[0].cnt + 1).padStart(3, '0')}`;
      const id = await salesOrderModel.create({ ...req.body, company_id: companyId, order_number: num, created_by: req.user?.id });
      return successResponse(res, 201, 'Sales order created', { id, order_number: num });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async update(req, res) {
    try {
      await salesOrderModel.update(req.params.id, req.body);
      return successResponse(res, 200, 'Sales order updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async delete(req, res) {
    try {
      await salesOrderModel.delete(req.params.id);
      return successResponse(res, 200, 'Sales order deleted');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};

const paymentController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const { type, page, limit } = req.query;
      const payments = await paymentModel.findByCompany(companyId, { type, page: parseInt(page) || 1, limit: parseInt(limit) || 50 });
      return successResponse(res, 200, 'Payments fetched', payments);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async getById(req, res) {
    try {
      const payment = await paymentModel.findById(req.params.id);
      if (!payment) return errorResponse(res, 404, 'Payment not found');
      return successResponse(res, 200, 'Payment fetched', payment);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM payments WHERE company_id = ?', [companyId]);
      const num = `PAY-${new Date().getFullYear()}-${String(count[0].cnt + 1).padStart(3, '0')}`;
      const id = await paymentModel.create({ ...req.body, company_id: companyId, payment_number: num, created_by: req.user?.id });
      return successResponse(res, 201, 'Payment created', { id, payment_number: num });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async delete(req, res) {
    try {
      await paymentModel.delete(req.params.id);
      return successResponse(res, 200, 'Payment deleted');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};

const creditNoteController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const notes = await creditNoteModel.findByCompany(companyId);
      return successResponse(res, 200, 'Credit notes fetched', notes);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM credit_notes WHERE company_id = ?', [companyId]);
      const num = `CN-${new Date().getFullYear()}-${String(count[0].cnt + 1).padStart(3, '0')}`;
      const id = await creditNoteModel.create({ ...req.body, company_id: companyId, credit_note_number: num, created_by: req.user?.id });
      return successResponse(res, 201, 'Credit note created', { id, credit_note_number: num });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async update(req, res) {
    try {
      await creditNoteModel.update(req.params.id, req.body);
      return successResponse(res, 200, 'Credit note updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};

const debitNoteController = {
  async getAll(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const notes = await debitNoteModel.findByCompany(companyId);
      return successResponse(res, 200, 'Debit notes fetched', notes);
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async create(req, res) {
    try {
      const companyId = req.headers['x-company-id'] || req.user?.company_id || req.query?.company_id || req.body?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');
      const [count] = await require('../config/db').execute('SELECT COUNT(*) as cnt FROM debit_notes WHERE company_id = ?', [companyId]);
      const num = `DN-${new Date().getFullYear()}-${String(count[0].cnt + 1).padStart(3, '0')}`;
      const id = await debitNoteModel.create({ ...req.body, company_id: companyId, debit_note_number: num, created_by: req.user?.id });
      return successResponse(res, 201, 'Debit note created', { id, debit_note_number: num });
    } catch (err) { return errorResponse(res, 500, err.message); }
  },
  async update(req, res) {
    try {
      await debitNoteModel.update(req.params.id, req.body);
      return successResponse(res, 200, 'Debit note updated');
    } catch (err) { return errorResponse(res, 500, err.message); }
  }
};


const invoiceController = {
  async getAll(req, res) {
    try {
      await invoiceModel.ensureInvoicesTables();
      const userRoleId = Number(req.user?.role_id);
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase();
      const isSuperAdmin = userRoleId === 1 || userRole.includes('super');

      let companyId;
      if (isSuperAdmin) {
        companyId = req.headers['x-company-id'] || req.query?.company_id || req.query?.companyId || req.user?.company_id || 'all';
      } else {
        companyId = req.user?.company_id || req.headers['x-company-id'];
      }
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');

      const branchId = isSuperAdmin
        ? (req.headers['x-branch-id'] || req.query.branch_id || req.user?.branch_id)
        : (req.user?.branch_id || req.headers['x-branch-id'] || req.query.branch_id);

      const rows = await invoiceModel.listHydrated({
        companyId: companyId === 'all' ? undefined : companyId,
        branchId,
      });
      return successResponse(res, 200, 'Invoices fetched', rows);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async getById(req, res) {
    try {
      const inv = await invoiceModel.findById(req.params.id);
      if (!inv) return errorResponse(res, 404, 'Invoice not found');
      return successResponse(res, 200, 'Invoice fetched', inv);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async create(req, res) {
    try {
      await invoiceModel.ensureInvoicesTables();
      const userRoleId = Number(req.user?.role_id);
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase().trim();
      const isSuperAdmin = userRoleId === 1 || userRole === 'super admin' || userRole === 'superadmin';

      const companyId = isSuperAdmin
        ? (req.headers['x-company-id'] || req.body.company_id || req.body.companyId || req.user?.company_id)
        : req.user?.company_id;
      if (!companyId) return errorResponse(res, 400, 'Company ID is required');

      const branchId = isSuperAdmin
        ? (req.body.branch_id || req.body.branchId || req.headers['x-branch-id'] || req.user?.branch_id || null)
        : (req.user?.branch_id || req.body.branch_id || req.body.branchId || null);

      const body = { ...req.body };
      const invoiceNumber =
        body.invoice_number ||
        body.invoiceNumber ||
        body.id ||
        `INV-${Date.now().toString().slice(-8)}`;

      const doc = {
        ...body,
        id: body.id || invoiceNumber,
        invoiceNumber,
        invoice_number: invoiceNumber,
        companyId: companyId,
        company_id: companyId,
        branchId: branchId,
        branch_id: branchId,
        client: body.client || body.clientName || body.customer || 'Client',
        clientEmail: body.clientEmail || body.client_email,
        clientPhone: body.clientPhone || body.client_phone,
        status: body.status || 'Not paid',
        paymentPlan: body.paymentPlan || body.payment_plan || null,
        paymentStructure: body.paymentStructure || body.payment_structure || null,
        primaryCategory: body.primaryCategory || body.category || null,
        targetModule: body.targetModule || body.target_module || null,
        subtotal: body.subtotal ?? body.total_amount,
        total: body.total ?? body.total_amount ?? body.totalInvoiced,
        totalInvoiced: body.totalInvoiced,
        dueDate: body.dueDate || body.due_date,
        billDate: body.billDate || body.invoiceDate,
        notes: body.notes,
        items: body.items || [],
        marketingPackage: body.marketingPackage || body.marketing_package,
        created_by: req.user?.id || null,
      };

      const sqlId = await invoiceModel.upsertDocument(doc);
      const saved = await invoiceModel.findById(sqlId);
      return successResponse(res, 201, 'Invoice created successfully', saved || { id: sqlId, invoice_number: invoiceNumber, sqlId });
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async update(req, res) {
    try {
      await invoiceModel.ensureInvoicesTables();
      const userRoleId = Number(req.user?.role_id);
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase().trim();
      const isSuperAdmin = userRoleId === 1 || userRole === 'super admin' || userRole === 'superadmin';

      const existing = await invoiceModel.findById(req.params.id);
      if (!existing) return errorResponse(res, 404, 'Invoice not found');
      if (!isSuperAdmin && String(existing.companyId) !== String(req.user?.company_id) && String(existing.company_id) !== String(req.user?.company_id)) {
        return errorResponse(res, 403, 'Access denied: You can only edit invoices for your assigned company');
      }

      const merged = {
        ...existing,
        ...req.body,
        id: req.body.id || existing.id,
        invoiceNumber: req.body.invoiceNumber || req.body.invoice_number || existing.invoiceNumber,
        companyId: req.body.companyId || req.body.company_id || existing.companyId,
        branchId: req.body.branchId !== undefined ? req.body.branchId : existing.branchId,
      };
      await invoiceModel.upsertDocument(merged);
      const saved = await invoiceModel.findById(req.params.id);
      return successResponse(res, 200, 'Invoice updated', saved);
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  },

  async delete(req, res) {
    try {
      const userRole = String(req.user?.role || req.user?.role_name || '').toLowerCase().trim();
      if (userRole.includes('client')) {
        return errorResponse(res, 403, 'Clients are not permitted to delete invoices');
      }
      const userRoleId = Number(req.user?.role_id);
      const isSuperAdmin = userRoleId === 1 || userRole === 'super admin' || userRole === 'superadmin';

      const existing = await invoiceModel.findById(req.params.id);
      if (!existing) return errorResponse(res, 404, 'Invoice not found');
      if (!isSuperAdmin && String(existing.companyId) !== String(req.user?.company_id) && String(existing.company_id) !== String(req.user?.company_id)) {
        return errorResponse(res, 403, 'Access denied: You can only delete invoices for your assigned company');
      }

      await invoiceModel.removeByIdOrNumber(req.params.id);
      return successResponse(res, 200, 'Invoice deleted');
    } catch (err) {
      return errorResponse(res, 500, err.message);
    }
  }
};

module.exports = {
  invoiceController, quotationController, estimateController, salesOrderController, paymentController, creditNoteController, debitNoteController };
