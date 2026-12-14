-- Entity detail tabs: notes, comments, timesheets, expenses, milestones
-- Plus tasks.entity_type / tasks.entity_id for Project + Digital Marketing linking

CREATE TABLE IF NOT EXISTS notes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'project | digital_marketing',
  entity_id VARCHAR(191) NOT NULL,
  title VARCHAR(500) NOT NULL DEFAULT '',
  body TEXT NULL,
  created_by VARCHAR(191) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  KEY idx_notes_entity (entity_type, entity_id, deleted_at),
  KEY idx_notes_tenant (company_id, branch_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS comments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'project | digital_marketing',
  entity_id VARCHAR(191) NOT NULL,
  text TEXT NOT NULL,
  created_by VARCHAR(191) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  KEY idx_comments_entity (entity_type, entity_id, deleted_at),
  KEY idx_comments_tenant (company_id, branch_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS timesheets (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'project | digital_marketing',
  entity_id VARCHAR(191) NOT NULL,
  date DATE NOT NULL,
  hours DECIMAL(8,2) NOT NULL DEFAULT 0,
  description TEXT NULL,
  user_id VARCHAR(191) NULL,
  created_by VARCHAR(191) NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  KEY idx_ts_entity (entity_type, entity_id, deleted_at),
  KEY idx_ts_tenant (company_id, branch_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS expenses (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'project | digital_marketing',
  entity_id VARCHAR(191) NOT NULL,
  title VARCHAR(500) NOT NULL,
  amount DECIMAL(14,2) NOT NULL DEFAULT 0,
  category VARCHAR(150) NULL,
  date DATE NULL,
  created_by VARCHAR(191) NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  KEY idx_exp_entity (entity_type, entity_id, deleted_at),
  KEY idx_exp_tenant (company_id, branch_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS milestones (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  company_id VARCHAR(100) NOT NULL,
  branch_id VARCHAR(128) NULL,
  sub_branch_id VARCHAR(128) NULL,
  entity_type VARCHAR(50) NOT NULL COMMENT 'project | digital_marketing',
  entity_id VARCHAR(191) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NULL,
  due_date VARCHAR(100) NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Pending',
  sort_order INT NOT NULL DEFAULT 0,
  created_by VARCHAR(191) NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  PRIMARY KEY (id),
  KEY idx_ms_entity (entity_type, entity_id, deleted_at),
  KEY idx_ms_tenant (company_id, branch_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Link tasks to project / digital_marketing entities
ALTER TABLE tasks
  ADD COLUMN IF NOT EXISTS entity_type VARCHAR(50) NULL COMMENT 'project | digital_marketing' AFTER source_id,
  ADD COLUMN IF NOT EXISTS entity_id VARCHAR(191) NULL AFTER entity_type;

-- MySQL < 8.0.12 may not support IF NOT EXISTS on ADD COLUMN — fallback handled in runner script
