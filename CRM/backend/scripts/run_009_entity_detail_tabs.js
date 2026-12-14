require("dotenv").config()
const fs = require("fs")
const path = require("path")
const mysql = require("mysql2/promise")

async function ensureTaskEntityColumns(conn) {
  const [cols] = await conn.query(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'tasks'
       AND COLUMN_NAME IN ('entity_type','entity_id')`
  )
  const have = new Set((cols || []).map((c) => c.COLUMN_NAME))
  if (!have.has("entity_type")) {
    await conn.query(
      `ALTER TABLE tasks ADD COLUMN entity_type VARCHAR(50) NULL COMMENT 'project | digital_marketing' AFTER source_id`
    )
    console.log("Added tasks.entity_type")
  }
  if (!have.has("entity_id")) {
    await conn.query(`ALTER TABLE tasks ADD COLUMN entity_id VARCHAR(191) NULL AFTER entity_type`)
    console.log("Added tasks.entity_id")
  }
  try {
    await conn.query(`ALTER TABLE tasks ADD KEY idx_tasks_entity (entity_type, entity_id, deleted_at)`)
  } catch (_) {}
}

async function main() {
  const sqlPath = path.join(__dirname, "../migrations/009_entity_detail_tabs.sql")
  let sql = fs.readFileSync(sqlPath, "utf8")
  // Strip ALTER block — handled separately for compatibility
  sql = sql.replace(/-- Link tasks[\s\S]*$/m, "")
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "crm_db",
    multipleStatements: true,
  })
  await conn.query(sql)
  await ensureTaskEntityColumns(conn)
  const [tables] = await conn.query(
    `SHOW TABLES WHERE Tables_in_${process.env.DB_NAME || "crm_db"} IN ('notes','comments','timesheets','expenses','milestones')`
  )
  console.log("Migration OK tables:", tables)
  await conn.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
