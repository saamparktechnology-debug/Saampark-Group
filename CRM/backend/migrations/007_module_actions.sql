-- Per-module action catalog (view/add/edit/delete/lockUnlock) for permissions UI
CREATE TABLE IF NOT EXISTS module_actions (
  id INT NOT NULL AUTO_INCREMENT,
  module_id INT NOT NULL,
  action VARCHAR(50) NOT NULL,
  label VARCHAR(100) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_module_actions_module_action (module_id, action),
  KEY idx_module_actions_module (module_id),
  CONSTRAINT fk_module_actions_module FOREIGN KEY (module_id) REFERENCES modules (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;