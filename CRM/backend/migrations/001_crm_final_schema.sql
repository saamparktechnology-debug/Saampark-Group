-- =============================================================================
-- SAAMPARK CRM — Final business schema (Phase 1 + foundation)
-- Database: crm_db (single database, NOT per-company DB)
-- Rule: ONE table per entity; tenant = company_id + branch_id + sub_branch_id
-- Frontend: unchanged (/api/v1/store/:key) — backend adapter maps SQL ↔ JSON
-- =============================================================================
-- ER doc: plans/DATABASE_FINAL_ER_PLAN.md
-- Run: mysql -u root -p crm_db < backend/migrations/001_crm_final_schema.sql
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------------------------
-- A. FOUNDATION (already in prod — create if missing)
-- -----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS companies (
  id INT NOT NULL AUTO_INCREMENT,
  slug VARCHAR(100) NOT NULL COMMENT 'tech, consultancy, abc — matches JSON companyId',
  name VARCHAR(200) NOT NULL,
  brand_name VARCHAR(150) NULL,
  division_name VARCHAR(150) NULL,
  currency VARCHAR(10) DEFAULT 'INR',
  currency_symbol VARCHAR(10) DEFAULT '₹',
  logo_url TEXT NULL,
  address TEXT NULL,
  phone VARCHAR(50) NULL,
  email VARCHAR(191) NULL,
  website VARCHAR(255) NULL,
  gstin VARCHAR(50) NULL,
  pan VARCHAR(50) NULL,
  cin VARCHAR(50) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_companies_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS roles (
  id INT NOT NULL,
  name VARCHAR(50) NOT NULL,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(100) NOT NULL,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'Teams',
  company_id VARCHAR(100) NULL COMMENT 'primary company slug',
  company_ids JSON NULL,
  branch_id VARCHAR(100) NULL,
  branch_ids JSON NULL,
  department VARCHAR(100) NULL,
  phone VARCHAR(50) NULL,
  avatar_url TEXT NULL,
  status VARCHAR(20) DEFAULT 'Active',
  kyc_status VARCHAR(30) DEFAULT 'Pending',
  permissions JSON NULL,
  allowed_modules JSON NULL,
  profile_json JSON NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_users_email (email),
  KEY idx_users_company (company_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS branches (
  id INT NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(128) NULL COMMENT 'branch_1789414575667 from JSON/app',
  company_id VARCHAR(100) NOT NULL COMMENT 'slug: tech, abc',
  company_fk INT NULL COMMENT 'optional link companies.id',
  name VARCHAR(150) NOT NULL,
  code VARCHAR(50) NULL,
  city VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  address TEXT NULL,
  phone VARCHAR(50) NULL,
  email VARCHAR(191) NULL,
  gstin VARCHAR(50) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  meta_json JSON NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_branches_external (external_id),
  KEY idx_branches_company (company_id),
  CONSTRAINT fk_branches_company_slug FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sub_branches (
  id INT NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(128) NULL,
  company_id VARCHAR(100) NOT NULL,
  branch_id INT NOT NULL,
  branch_external_id VARCHAR(128) NULL,
  name VARCHAR(150) NOT NULL,
  code VARCHAR(50) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  meta_json JSON NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_sub_branches_external (external_id),
  KEY idx_sub_branches_branch (branch_id),
  CONSTRAINT fk_sub_branches_branch FOREIGN KEY (branch_id) REFERENCES branches (id)
    ON DELETE CASCADE,
  CONSTRAINT fk_sub_branches_company_slug FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS master_types (
  id INT NOT NULL AUTO_INCREMENT,
  code VARCHAR(100) NOT NULL,
  name VARCHAR(150) NOT NULL,
  module_group VARCHAR(100) NOT NULL DEFAULT 'General',
  description TEXT NULL,
  allow_custom_other TINYINT(1) NOT NULL DEFAULT 0,
  is_system TINYINT(1) NOT NULL DEFAULT 1,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_master_types_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS master_options (
  id INT NOT NULL AUTO_INCREMENT,
  type_code VARCHAR(100) NOT NULL,
  company_id VARCHAR(100) NULL COMMENT 'NULL = all companies',
  label VARCHAR(255) NOT NULL,
  value VARCHAR(255) NOT NULL,
  code VARCHAR(100) NULL,
  metadata_json JSON NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_default TINYINT(1) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_by VARCHAR(100) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_master_options_type (type_code, is_active, sort_order),
  KEY idx_master_options_company (company_id),
  CONSTRAINT fk_master_options_type FOREIGN KEY (type_code) REFERENCES master_types (code)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS departments (
  id INT NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(100) NULL,
  name VARCHAR(150) NOT NULL,
  code VARCHAR(50) NULL,
  description TEXT NULL,
  head_user_id VARCHAR(100) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_departments_company (company_id),
  CONSTRAINT fk_departments_company_slug FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS designations (
  id INT NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  name VARCHAR(150) NOT NULL,
  level INT DEFAULT 0,
  description TEXT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_designations_company (company_id),
  CONSTRAINT fk_designations_company_slug FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS teams (
  id INT NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(100) NULL,
  department_id INT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_teams_company (company_id),
  CONSTRAINT fk_teams_company_slug FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_teams_department FOREIGN KEY (department_id) REFERENCES departments (id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS team_members (
  id INT NOT NULL AUTO_INCREMENT,
  team_id INT NOT NULL,
  user_id VARCHAR(100) NOT NULL,
  role_in_team VARCHAR(50) DEFAULT 'member',
  joined_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_team_user (team_id, user_id),
  CONSTRAINT fk_team_members_team FOREIGN KEY (team_id) REFERENCES teams (id) ON DELETE CASCADE,
  CONSTRAINT fk_team_members_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS deleted_items (
  id INT NOT NULL AUTO_INCREMENT,
  item_id VARCHAR(191) NOT NULL,
  module_name VARCHAR(100) NOT NULL DEFAULT 'global',
  company_id VARCHAR(100) NULL,
  deleted_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_deleted_item_mod (item_id, module_name),
  KEY idx_deleted_module (module_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS activity_logs (
  id BIGINT NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NULL,
  user_id VARCHAR(100) NULL,
  user_name VARCHAR(150) NULL,
  action VARCHAR(100) NOT NULL,
  module_name VARCHAR(100) NULL,
  entity_external_id VARCHAR(191) NULL,
  details TEXT NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_activity_company (company_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_data (
  module_key VARCHAR(100) NOT NULL,
  data_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (module_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT 'Post-migration: archive / settings / permissions only for business keys';

-- -----------------------------------------------------------------------------
-- B. PHASE 1 BUSINESS — source of truth (replaces app_data leads_*, invoices_*, …)
-- If old empty `leads` (VARCHAR PK) exists: backup then DROP or RENAME to leads_legacy_v1
-- -----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS leads (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(191) NOT NULL COMMENT 'JSON id: lead_1787...',
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  lead_type ENUM('Organization','Person') NOT NULL DEFAULT 'Organization',
  name VARCHAR(255) NOT NULL,
  primary_contact VARCHAR(255) NULL,
  secondary_contact VARCHAR(255) NULL,
  phone VARCHAR(50) NULL,
  secondary_phone VARCHAR(50) NULL,
  email VARCHAR(191) NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'New',
  source VARCHAR(100) NULL,
  service VARCHAR(255) NULL,
  owner_user_id VARCHAR(100) NULL,
  caller_user_id VARCHAR(100) NULL,
  assigned_to_user_id VARCHAR(100) NULL,
  client_external_id VARCHAR(191) NULL,
  client_name VARCHAR(255) NULL,
  probability DECIMAL(5,2) NULL,
  deal_value DECIMAL(15,2) NULL,
  currency VARCHAR(10) DEFAULT 'INR',
  address TEXT NULL,
  city VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  district VARCHAR(100) NULL,
  zip VARCHAR(20) NULL,
  country VARCHAR(100) NULL,
  gst_number VARCHAR(50) NULL,
  website VARCHAR(255) NULL,
  reminder_at DATETIME NULL,
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  labels_json JSON NULL,
  data_json JSON NULL COMMENT 'unmapped fields for 1:1 store JSON export',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_leads_external (external_id),
  KEY idx_leads_tenant (company_id, branch_id, status, deleted_at),
  KEY idx_leads_phone (phone),
  KEY idx_leads_client (client_external_id),
  CONSTRAINT fk_leads_company FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clients (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(191) NOT NULL COMMENT 'JSON id: cli_...',
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  client_type VARCHAR(50) NULL,
  name VARCHAR(255) NOT NULL,
  primary_contact VARCHAR(255) NULL,
  email VARCHAR(191) NULL,
  phone VARCHAR(50) NULL,
  secondary_phone VARCHAR(50) NULL,
  address TEXT NULL,
  city VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  gst_number VARCHAR(50) NULL,
  status VARCHAR(30) DEFAULT 'Active',
  total_revenue DECIMAL(15,2) DEFAULT 0.00,
  owner_user_id VARCHAR(100) NULL,
  data_json JSON NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_clients_external (external_id),
  KEY idx_clients_tenant (company_id, branch_id, deleted_at),
  KEY idx_clients_email (email),
  CONSTRAINT fk_clients_company FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quotations (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(191) NOT NULL,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  quotation_number VARCHAR(100) NOT NULL,
  client_id BIGINT UNSIGNED NULL,
  client_external_id VARCHAR(191) NULL,
  client_name VARCHAR(255) NULL,
  client_email VARCHAR(191) NULL,
  client_phone VARCHAR(50) NULL,
  title VARCHAR(255) NULL,
  subtotal DECIMAL(15,2) DEFAULT 0.00,
  discount_amount DECIMAL(15,2) DEFAULT 0.00,
  tax_amount DECIMAL(15,2) DEFAULT 0.00,
  total_amount DECIMAL(15,2) DEFAULT 0.00,
  status VARCHAR(50) DEFAULT 'Draft',
  validity_days INT DEFAULT 30,
  terms TEXT NULL,
  notes TEXT NULL,
  converted_invoice_external_id VARCHAR(191) NULL,
  data_json JSON NULL,
  created_by VARCHAR(100) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_quotations_external (external_id),
  UNIQUE KEY uk_quotations_number (company_id, quotation_number),
  KEY idx_quotations_tenant (company_id, branch_id, status),
  CONSTRAINT fk_quotations_company FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_quotations_client FOREIGN KEY (client_id) REFERENCES clients (id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quotation_items (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  quotation_id BIGINT UNSIGNED NOT NULL,
  line_no INT NOT NULL DEFAULT 1,
  description VARCHAR(500) NOT NULL,
  sac_code VARCHAR(50) NULL,
  quantity DECIMAL(12,4) NOT NULL DEFAULT 1.0000,
  unit VARCHAR(50) NULL,
  unit_price DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  discount_percent DECIMAL(5,2) DEFAULT 0.00,
  tax_percent DECIMAL(5,2) DEFAULT 0.00,
  line_total DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  metadata_json JSON NULL,
  PRIMARY KEY (id),
  KEY idx_quotation_items_quote (quotation_id),
  CONSTRAINT fk_quotation_items_quotation FOREIGN KEY (quotation_id) REFERENCES quotations (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS invoices (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(191) NOT NULL,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  invoice_number VARCHAR(100) NOT NULL,
  client_id BIGINT UNSIGNED NULL,
  client_external_id VARCHAR(191) NULL,
  client_name VARCHAR(255) NULL,
  client_email VARCHAR(191) NULL,
  client_phone VARCHAR(50) NULL,
  quotation_id BIGINT UNSIGNED NULL,
  subtotal DECIMAL(15,2) DEFAULT 0.00,
  discount_amount DECIMAL(15,2) DEFAULT 0.00,
  tax_amount DECIMAL(15,2) DEFAULT 0.00,
  shipping_cost DECIMAL(15,2) DEFAULT 0.00,
  total_amount DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  paid_amount DECIMAL(15,2) DEFAULT 0.00,
  balance_due DECIMAL(15,2) GENERATED ALWAYS AS (GREATEST(total_amount - paid_amount, 0)) STORED,
  status VARCHAR(50) DEFAULT 'Draft',
  due_date DATE NULL,
  invoice_date DATE NULL,
  terms TEXT NULL,
  notes TEXT NULL,
  data_json JSON NULL,
  created_by VARCHAR(100) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_invoices_external (external_id),
  UNIQUE KEY uk_invoices_number (company_id, invoice_number),
  KEY idx_invoices_tenant (company_id, branch_id, status),
  CONSTRAINT fk_invoices_company FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_invoices_client FOREIGN KEY (client_id) REFERENCES clients (id) ON DELETE SET NULL,
  CONSTRAINT fk_invoices_quotation FOREIGN KEY (quotation_id) REFERENCES quotations (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS invoice_lines (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_id BIGINT UNSIGNED NOT NULL,
  line_no INT NOT NULL DEFAULT 1,
  description VARCHAR(500) NOT NULL,
  sac_code VARCHAR(50) NULL,
  quantity DECIMAL(12,4) NOT NULL DEFAULT 1.0000,
  unit VARCHAR(50) NULL,
  unit_price DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  discount_percent DECIMAL(5,2) DEFAULT 0.00,
  tax_percent DECIMAL(5,2) DEFAULT 0.00,
  line_total DECIMAL(15,2) NOT NULL DEFAULT 0.00,
  metadata_json JSON NULL,
  PRIMARY KEY (id),
  KEY idx_invoice_lines_invoice (invoice_id),
  CONSTRAINT fk_invoice_lines_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  external_id VARCHAR(191) NOT NULL,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  payment_number VARCHAR(100) NULL,
  invoice_id BIGINT UNSIGNED NULL,
  invoice_external_id VARCHAR(191) NULL,
  client_id BIGINT UNSIGNED NULL,
  client_external_id VARCHAR(191) NULL,
  amount DECIMAL(15,2) NOT NULL,
  payment_method VARCHAR(50) NULL,
  payment_date DATE NOT NULL,
  reference_number VARCHAR(150) NULL,
  notes TEXT NULL,
  status VARCHAR(50) DEFAULT 'completed',
  data_json JSON NULL,
  created_by VARCHAR(100) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_payments_external (external_id),
  KEY idx_payments_tenant (company_id, branch_id, payment_date),
  KEY idx_payments_invoice (invoice_id),
  CONSTRAINT fk_payments_company FOREIGN KEY (company_id) REFERENCES companies (slug)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_payments_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id) ON DELETE SET NULL,
  CONSTRAINT fk_payments_client FOREIGN KEY (client_id) REFERENCES clients (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- C. PHASE 2 (optional — same pattern; uncomment when needed)
-- -----------------------------------------------------------------------------

/*
CREATE TABLE IF NOT EXISTS projects ( ... );
CREATE TABLE IF NOT EXISTS tasks ( ... );
*/

SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------------------------------
-- D. Example tenant query (Barasat branch, tech company)
-- -----------------------------------------------------------------------------
-- SELECT l.*
-- FROM leads l
-- WHERE l.company_id = 'tech'
--   AND l.branch_id = 'branch_1789414575667'
--   AND l.deleted_at IS NULL
-- ORDER BY l.updated_at DESC
-- LIMIT 50;