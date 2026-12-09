-- Branch + Sub-Branch module enablement
-- Run via: node backend/scripts/ensure_branch_subbranch_modules.js

CREATE TABLE IF NOT EXISTS branch_modules (
  id INT NOT NULL AUTO_INCREMENT,
  branch_id VARCHAR(100) NOT NULL,
  module_id INT NOT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_branch_module (branch_id, module_id),
  KEY idx_branch_modules_branch (branch_id),
  CONSTRAINT fk_branch_modules_module FOREIGN KEY (module_id) REFERENCES modules (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sub_branch_modules (
  id INT NOT NULL AUTO_INCREMENT,
  sub_branch_id VARCHAR(100) NOT NULL,
  module_id INT NOT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_sub_branch_module (sub_branch_id, module_id),
  KEY idx_sub_branch_modules_sub (sub_branch_id),
  CONSTRAINT fk_sub_branch_modules_module FOREIGN KEY (module_id) REFERENCES modules (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
