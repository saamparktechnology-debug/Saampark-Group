require("dotenv").config()
const fs = require("fs")
const path = require("path")
const mysql = require("mysql2/promise")

async function main() {
  const sqlPath = path.join(__dirname, "../migrations/008_digital_marketing.sql")
  const sql = fs.readFileSync(sqlPath, "utf8")
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "crm_db",
    multipleStatements: true,
  })
  await conn.query(sql)
  const [rows] = await conn.query("SHOW TABLES LIKE 'digital_marketing'")
  console.log("Migration OK:", rows)
  await conn.end()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
