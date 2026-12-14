const pool = require("../config/db");

let _migratedOnce = false;

async function ensureInvoicesTables() {
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS invoices (
        id INT AUTO_INCREMENT PRIMARY KEY,
        company_id VARCHAR(100) NULL,
        branch_id VARCHAR(100) NULL,
        client_id INT NULL,
        client VARCHAR(255) NULL,
        client_email VARCHAR(255) NULL,
        client_phone VARCHAR(100) NULL,
        client_address TEXT NULL,
        client_gstin VARCHAR(50) NULL,
        invoice_number VARCHAR(100) NOT NULL,
        project VARCHAR(255) NULL,
        title VARCHAR(255) NULL,
        description TEXT NULL,
        subtotal DECIMAL(15,2) DEFAULT 0,
        discount_amount DECIMAL(15,2) DEFAULT 0,
        tax_amount DECIMAL(15,2) DEFAULT 0,
        total_amount DECIMAL(15,2) DEFAULT 0,
        paid_amount DECIMAL(15,2) DEFAULT 0,
        due_amount DECIMAL(15,2) DEFAULT 0,
        currency VARCHAR(10) DEFAULT 'INR',
        status VARCHAR(50) DEFAULT 'Not paid',
        payment_plan VARCHAR(50) NULL,
        payment_structure VARCHAR(255) NULL,
        primary_category VARCHAR(100) NULL,
        target_module VARCHAR(50) NULL,
        bill_date DATE NULL,
        due_date DATE NULL,
        pdf_ref VARCHAR(255) NULL,
        notes TEXT NULL,
        terms TEXT NULL,
        marketing_package_json LONGTEXT NULL,
        data_json LONGTEXT NULL,
        created_by INT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uk_invoice_number (invoice_number),
        KEY idx_inv_company (company_id),
        KEY idx_inv_branch (branch_id),
        KEY idx_inv_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS invoice_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        invoice_id INT NOT NULL,
        product_id INT NULL,
        name VARCHAR(255) NULL,
        description TEXT NULL,
        sac VARCHAR(50) NULL,
        quantity DECIMAL(10,2) DEFAULT 1,
        unit VARCHAR(50) NULL,
        unit_price DECIMAL(15,2) DEFAULT 0,
        discount_percent DECIMAL(5,2) DEFAULT 0,
        tax_percent DECIMAL(5,2) DEFAULT 0,
        tax_amount DECIMAL(15,2) DEFAULT 0,
        total DECIMAL(15,2) DEFAULT 0,
        KEY idx_inv_items_invoice (invoice_id),
        CONSTRAINT fk_invoice_items_invoice
          FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
  } catch (err) {
    console.warn("[invoices] ensureInvoicesTables:", err.message);
  }
}

function parseMoney(val) {
  if (val === null || val === undefined || val === "") return 0;
  if (typeof val === "number") return Number.isFinite(val) ? val : 0;
  const n = Number(String(val).replace(/[₹,\s]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function toDateOrNull(val) {
  if (!val) return null;
  const s = String(val).trim();
  if (!s || s.startsWith("0000")) return null;
  // DD/MM/YYYY
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  }
  // already ISO-ish
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  return null;
}

function extractFields(doc) {
  const d = doc && typeof doc === "object" ? doc : {};
  const invoiceNumber = String(
    d.invoiceNumber || d.invoice_number || d.id || `INV-${Date.now()}`,
  ).trim();
  const client = String(
    d.client || d.clientName || d.customer || d.customer_name || "Client",
  ).trim();
  const companyId = String(
    d.companyId || d.company_id || d.company || "tech",
  ).trim();
  const branchIdRaw = d.branchId ?? d.branch_id ?? null;
  const branchId =
    branchIdRaw === undefined ||
    branchIdRaw === null ||
    branchIdRaw === "" ||
    branchIdRaw === "null"
      ? null
      : String(branchIdRaw);
  const subtotal = parseMoney(
    d.subtotal ?? d.baseAmount ?? d.taxableBase ?? d.taxableAmount,
  );
  const total = parseMoney(
    d.total ?? d.totalAmount ?? d.totalInvoiced ?? subtotal,
  );
  const tax = parseMoney(d.tax ?? d.tax_amount ?? d.gstAmount);
  const paid = parseMoney(d.paidAmount ?? d.paymentReceived);
  const due = parseMoney(d.dueAmount ?? d.due ?? Math.max(0, total - paid));
  const discount = parseMoney(d.discount ?? d.discount_amount);
  let clientId = d.clientId ?? d.client_id ?? null;
  if (clientId !== null && clientId !== undefined && clientId !== "") {
    const n = Number(clientId);
    clientId = Number.isFinite(n) && n > 0 ? n : null;
  } else {
    clientId = null;
  }

  const marketing =
    d.marketingPackage || d.marketing_package || d.marketingPackageJson || null;

  return {
    company_id: companyId,
    branch_id: branchId,
    client_id: clientId,
    client,
    client_email: d.clientEmail || d.client_email || d.customerEmail || null,
    client_phone: d.clientPhone || d.client_phone || d.customerPhone || null,
    client_address: d.clientAddress || d.client_address || null,
    client_gstin: d.clientGstin || d.client_gstin || d.gstin || null,
    invoice_number: invoiceNumber,
    project: d.project || d.title || null,
    title: d.title || d.project || null,
    description: d.description || null,
    subtotal,
    discount_amount: discount,
    tax_amount: tax,
    total_amount: total,
    paid_amount: paid,
    due_amount: due,
    currency: d.currency || "INR",
    status: d.status || "Not paid",
    payment_plan: d.paymentPlan || d.payment_plan || null,
    payment_structure: d.paymentStructure || d.payment_structure || null,
    primary_category: d.primaryCategory || d.category || null,
    target_module: d.targetModule || d.target_module || null,
    bill_date: toDateOrNull(d.billDate || d.invoiceDate || d.date),
    due_date: toDateOrNull(d.dueDate || d.validTill || d.validUntil),
    pdf_ref: d.pdfRef || d.pdf_ref || d.pdfUrl || null,
    notes: d.notes || null,
    terms: d.terms || null,
    marketing_package_json: marketing ? JSON.stringify(marketing) : null,
    data_json: JSON.stringify({
      ...d,
      id: d.id || invoiceNumber,
      invoiceNumber,
      companyId,
      branchId,
    }),
    created_by: d.created_by || d.createdBy || null,
  };
}

function hydrateRow(row, items = []) {
  let parsed = {};
  if (row.data_json) {
    try {
      parsed =
        typeof row.data_json === "string"
          ? JSON.parse(row.data_json)
          : row.data_json || {};
    } catch (_) {
      parsed = {};
    }
  }
  let marketingPackage = parsed.marketingPackage || null;
  if (!marketingPackage && row.marketing_package_json) {
    try {
      marketingPackage =
        typeof row.marketing_package_json === "string"
          ? JSON.parse(row.marketing_package_json)
          : row.marketing_package_json;
    } catch (_) {}
  }

  const lineItems =
    Array.isArray(parsed.items) && parsed.items.length > 0
      ? parsed.items
      : (items || []).map((it) => ({
          id: `item-${it.id}`,
          serviceName: it.name || it.description || "Item",
          description: it.description || "",
          sacCode: it.sac || "",
          qty: Number(it.quantity) || 1,
          unit: it.unit || "Project",
          rate: Number(it.unit_price) || 0,
          gstRate: Number(it.tax_percent) || 0,
          gstAmount: Number(it.tax_amount) || 0,
          totalAmount: Number(it.total) || 0,
        }));

  const invoiceNumber = row.invoice_number || parsed.invoiceNumber || parsed.id;
  const total = Number(row.total_amount) || parseMoney(parsed.totalInvoiced) || 0;
  const paid = Number(row.paid_amount) || parseMoney(parsed.paymentReceived) || 0;
  const due =
    Number(row.due_amount) ||
    parseMoney(parsed.due) ||
    Math.max(0, total - paid);

  return {
    ...parsed,
    sqlId: row.id,
    id: parsed.id || invoiceNumber,
    invoiceNumber,
    invoice_number: invoiceNumber,
    client: row.client || parsed.client || "Client",
    clientEmail: row.client_email || parsed.clientEmail,
    clientPhone: row.client_phone || parsed.clientPhone,
    clientAddress: row.client_address || parsed.clientAddress,
    clientGstin: row.client_gstin || parsed.clientGstin,
    companyId: row.company_id || parsed.companyId || "tech",
    company_id: row.company_id || parsed.companyId || "tech",
    branchId: row.branch_id || parsed.branchId || null,
    branch_id: row.branch_id || parsed.branchId || null,
    project: row.project || parsed.project || "",
    status: row.status || parsed.status || "Not paid",
    paymentPlan: row.payment_plan || parsed.paymentPlan || null,
    paymentStructure: row.payment_structure || parsed.paymentStructure || null,
    primaryCategory: row.primary_category || parsed.primaryCategory || null,
    targetModule: row.target_module || parsed.targetModule || null,
    billDate: row.bill_date || parsed.billDate || null,
    dueDate: row.due_date || parsed.dueDate || null,
    pdfRef: row.pdf_ref || parsed.pdfRef || null,
    subtotal: Number(row.subtotal) || parsed.subtotal || 0,
    tax: Number(row.tax_amount) || parsed.tax || 0,
    gstAmount: Number(row.tax_amount) || parsed.gstAmount || 0,
    total,
    totalInvoiced:
      parsed.totalInvoiced || `₹${Number(total).toLocaleString("en-IN")}`,
    paymentReceived:
      parsed.paymentReceived || `₹${Number(paid).toLocaleString("en-IN")}`,
    due: parsed.due || `₹${Number(due).toLocaleString("en-IN")}`,
    paidAmount: paid,
    dueAmount: due,
    notes: row.notes || parsed.notes,
    terms: row.terms || parsed.terms,
    marketingPackage,
    items: lineItems,
    createdAt: row.created_at || parsed.createdAt,
    updatedAt: row.updated_at || parsed.updatedAt,
  };
}

async function replaceItems(conn, invoiceId, items) {
  await conn.execute("DELETE FROM invoice_items WHERE invoice_id = ?", [
    invoiceId,
  ]);
  if (!Array.isArray(items) || items.length === 0) return;
  for (const item of items) {
    const name =
      item.serviceName || item.name || item.description || "Item";
    const qty = Number(item.qty ?? item.quantity) || 1;
    const rate = Number(item.rate ?? item.unit_price ?? item.unitPrice) || 0;
    const taxPct = Number(item.gstRate ?? item.tax_percent ?? item.taxPercent) || 0;
    const taxAmt =
      Number(item.gstAmount ?? item.tax_amount) ||
      Math.round(qty * rate * (taxPct / 100));
    const total =
      Number(item.totalAmount ?? item.total) || qty * rate + taxAmt;
    await conn.execute(
      `INSERT INTO invoice_items
        (invoice_id, product_id, name, description, sac, quantity, unit, unit_price, discount_percent, tax_percent, tax_amount, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        invoiceId,
        item.product_id || item.productId || null,
        name,
        item.description || null,
        item.sacCode || item.sac || null,
        qty,
        item.unit || null,
        rate,
        Number(item.discount_percent || item.discount || 0) || 0,
        taxPct,
        taxAmt,
        total,
      ],
    );
  }
}

async function upsertDocument(doc, { conn: externalConn } = {}) {
  await ensureInvoicesTables();
  const fields = extractFields(doc);
  const own = !externalConn;
  const conn = externalConn || (await pool.getConnection());
  try {
    if (own) await conn.beginTransaction();

    const [existing] = await conn.execute(
      "SELECT id FROM invoices WHERE invoice_number = ?",
      [fields.invoice_number],
    );

    let invoiceId;
    if (existing[0]) {
      invoiceId = existing[0].id;
      await conn.execute(
        `UPDATE invoices SET
          company_id=?, branch_id=?, client_id=?, client=?, client_email=?, client_phone=?,
          client_address=?, client_gstin=?, project=?, title=?, description=?,
          subtotal=?, discount_amount=?, tax_amount=?, total_amount=?, paid_amount=?, due_amount=?,
          currency=?, status=?, payment_plan=?, payment_structure=?, primary_category=?,
          target_module=?, bill_date=?, due_date=?, pdf_ref=?, notes=?, terms=?,
          marketing_package_json=?, data_json=?, created_by=COALESCE(?, created_by)
         WHERE id=?`,
        [
          fields.company_id,
          fields.branch_id,
          fields.client_id,
          fields.client,
          fields.client_email,
          fields.client_phone,
          fields.client_address,
          fields.client_gstin,
          fields.project,
          fields.title,
          fields.description,
          fields.subtotal,
          fields.discount_amount,
          fields.tax_amount,
          fields.total_amount,
          fields.paid_amount,
          fields.due_amount,
          fields.currency,
          fields.status,
          fields.payment_plan,
          fields.payment_structure,
          fields.primary_category,
          fields.target_module,
          fields.bill_date,
          fields.due_date,
          fields.pdf_ref,
          fields.notes,
          fields.terms,
          fields.marketing_package_json,
          fields.data_json,
          fields.created_by,
          invoiceId,
        ],
      );
    } else {
      const [result] = await conn.execute(
        `INSERT INTO invoices (
          company_id, branch_id, client_id, client, client_email, client_phone, client_address, client_gstin,
          invoice_number, project, title, description, subtotal, discount_amount, tax_amount, total_amount,
          paid_amount, due_amount, currency, status, payment_plan, payment_structure, primary_category,
          target_module, bill_date, due_date, pdf_ref, notes, terms, marketing_package_json, data_json, created_by
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
          fields.company_id,
          fields.branch_id,
          fields.client_id,
          fields.client,
          fields.client_email,
          fields.client_phone,
          fields.client_address,
          fields.client_gstin,
          fields.invoice_number,
          fields.project,
          fields.title,
          fields.description,
          fields.subtotal,
          fields.discount_amount,
          fields.tax_amount,
          fields.total_amount,
          fields.paid_amount,
          fields.due_amount,
          fields.currency,
          fields.status,
          fields.payment_plan,
          fields.payment_structure,
          fields.primary_category,
          fields.target_module,
          fields.bill_date,
          fields.due_date,
          fields.pdf_ref,
          fields.notes,
          fields.terms,
          fields.marketing_package_json,
          fields.data_json,
          fields.created_by,
        ],
      );
      invoiceId = result.insertId;
    }

    const items = Array.isArray(doc.items) ? doc.items : [];
    await replaceItems(conn, invoiceId, items);

    if (own) await conn.commit();
    return invoiceId;
  } catch (err) {
    if (own) await conn.rollback();
    throw err;
  } finally {
    if (own) conn.release();
  }
}

async function listHydrated({ companyId, branchId } = {}) {
  await ensureInvoicesTables();
  let query = "SELECT * FROM invoices WHERE 1=1";
  const params = [];
  if (companyId && companyId !== "all") {
    const c = String(companyId).toLowerCase().trim();
    // Alias: 4 ↔ sourav-engineer-wala, 1 ↔ tech, 2 ↔ consultancy
    if (c === "4" || c.includes("sourav")) {
      query += " AND (LOWER(company_id) = ? OR company_id = ? OR LOWER(company_id) LIKE ?)";
      params.push("sourav-engineer-wala", "4", "%sourav%");
    } else if (c === "1" || c === "tech") {
      query += " AND (LOWER(company_id) IN ('tech','1') OR company_id = ?)";
      params.push(companyId);
    } else if (c === "2" || c === "consultancy" || c.includes("consult")) {
      query += " AND (LOWER(company_id) IN ('consultancy','2','digital','print') OR company_id = ?)";
      params.push(companyId);
    } else {
      query += " AND (company_id = ? OR LOWER(company_id) = ?)";
      params.push(companyId, c);
    }
  }
  if (branchId && branchId !== "all" && branchId !== "hq" && branchId !== "main") {
    query += " AND (branch_id = ? OR branch_id IS NULL OR branch_id = '')";
    params.push(String(branchId));
  }
  query += " ORDER BY COALESCE(bill_date, created_at) DESC, id DESC";

  const [rows] = await pool.execute(query, params);
  const out = [];
  for (const row of rows) {
    const [items] = await pool.execute(
      "SELECT * FROM invoice_items WHERE invoice_id = ?",
      [row.id],
    );
    out.push(hydrateRow(row, items));
  }
  return out;
}

async function findById(idOrNumber) {
  await ensureInvoicesTables();
  const key = String(idOrNumber);
  let [rows] = await pool.execute(
    "SELECT * FROM invoices WHERE id = ? OR invoice_number = ? LIMIT 1",
    [Number.isFinite(Number(key)) ? Number(key) : -1, key],
  );
  if (!rows[0]) {
    // also match data_json id via invoice_number already covered
    return null;
  }
  const [items] = await pool.execute(
    "SELECT * FROM invoice_items WHERE invoice_id = ?",
    [rows[0].id],
  );
  return hydrateRow(rows[0], items);
}

async function removeByIdOrNumber(idOrNumber) {
  await ensureInvoicesTables();
  const key = String(idOrNumber);
  const [rows] = await pool.execute(
    "SELECT id FROM invoices WHERE id = ? OR invoice_number = ? LIMIT 1",
    [Number.isFinite(Number(key)) ? Number(key) : -1, key],
  );
  if (!rows[0]) return false;
  await pool.execute("DELETE FROM invoice_items WHERE invoice_id = ?", [
    rows[0].id,
  ]);
  await pool.execute("DELETE FROM invoices WHERE id = ?", [rows[0].id]);
  return true;
}

async function replaceAllFromList(list) {
  await ensureInvoicesTables();
  if (!Array.isArray(list)) return { upserted: 0 };
  let upserted = 0;
  for (const doc of list) {
    if (!doc) continue;
    await upsertDocument(doc);
    upserted += 1;
  }
  return { upserted };
}

async function migrateFromAppData({ force = false } = {}) {
  await ensureInvoicesTables();
  if (_migratedOnce && !force) return { skipped: true };

  const keys = [
    "invoices",
    "invoices_sourav-engineer-wala",
    "invoices_4",
    "invoices_tech",
    "invoices_1",
    "invoices_consultancy",
    "invoices_2",
  ];

  const byNumber = new Map();
  for (const key of keys) {
    try {
      const [rows] = await pool.execute(
        "SELECT data_json FROM app_data WHERE module_key = ?",
        [key],
      );
      if (!rows[0]?.data_json) continue;
      let list;
      try {
        list = JSON.parse(rows[0].data_json);
      } catch {
        continue;
      }
      if (!Array.isArray(list)) continue;
      for (const doc of list) {
        if (!doc) continue;
        const num = String(
          doc.invoiceNumber || doc.invoice_number || doc.id || "",
        )
          .trim()
          .toUpperCase();
        if (!num) continue;
        // Prefer richer / later docs; company-scoped keys overwrite generic if same number
        byNumber.set(num, doc);
      }
    } catch (e) {
      console.warn("[invoices] migrate read", key, e.message);
    }
  }

  let upserted = 0;
  for (const doc of byNumber.values()) {
    try {
      await upsertDocument(doc);
      upserted += 1;
    } catch (e) {
      console.warn(
        "[invoices] migrate upsert failed",
        doc.id || doc.invoiceNumber,
        e.message,
      );
    }
  }

  _migratedOnce = true;
  console.log(
    `[invoices] Migrated ${upserted} invoice(s) from app_data into SQL invoices table`,
  );
  return { upserted, unique: byNumber.size };
}

// Boot: create tables then migrate once
ensureInvoicesTables()
  .then(() => migrateFromAppData())
  .catch((e) => console.warn("[invoices] boot migrate:", e.message));

const invoiceModel = {
  ensureInvoicesTables,
  migrateFromAppData,
  upsertDocument,
  listHydrated,
  findById,
  removeByIdOrNumber,
  replaceAllFromList,
  hydrateRow,
  extractFields,
};

module.exports = invoiceModel;
