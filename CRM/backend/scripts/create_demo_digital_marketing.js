/**
 * Create demo Digital Marketing campaign via service layer
 * (same path as POST /api/v1/crm/digital-marketing — not raw SQL insert).
 */
require("dotenv").config()
const dm = require("../src/services/crmDigitalMarketingService")
const { listClients } = require("../src/services/crmLeadClientService")

function ymd(d) {
  return d.toISOString().split("T")[0]
}

async function main() {
  const pool = require("../src/config/db")

  // Super-admin style company scope: prefer first company slug / active company from DB
  let companyId = "tech"
  try {
    const [cos] = await pool.execute(
      "SELECT id, slug, name FROM companies ORDER BY id ASC LIMIT 5"
    )
    if (cos && cos[0]) {
      companyId = String(cos[0].slug || cos[0].id || companyId)
    }
  } catch (_) {
    try {
      const [cos] = await pool.execute(
        "SELECT id, company_slug as slug, name FROM companies ORDER BY id ASC LIMIT 5"
      )
      if (cos && cos[0]) companyId = String(cos[0].slug || cos[0].id || companyId)
    } catch (_) {}
  }

  // Prefer sourav / known demo company if present
  try {
    const [hit] = await pool.execute(
      "SELECT id, slug FROM companies WHERE slug LIKE '%sourav%' OR name LIKE '%Sourav%' OR id = 4 LIMIT 1"
    )
    if (hit && hit[0]) companyId = String(hit[0].slug || hit[0].id)
  } catch (_) {}

  let clientName = "Demo Client"
  let clientId = undefined
  try {
    const clients = await listClients({ companyId: "all" })
    if (Array.isArray(clients) && clients.length > 0) {
      const c = clients[0]
      clientName = c.name || c.clientName || clientName
      clientId = c.id || c.external_id || undefined
    }
  } catch (e) {
    console.warn("clients lookup:", e.message)
  }

  let member = null
  try {
    // users table has full_name + role_id (no `name` / `role` columns)
    const [users] = await pool.execute(
      `SELECT u.id, u.full_name, u.email, u.department, r.name AS role_name
       FROM users u
       LEFT JOIN roles r ON r.id = u.role_id
       WHERE u.deleted_at IS NULL
         AND (u.status IS NULL OR LOWER(u.status) != 'inactive')
         AND LOWER(COALESCE(r.name, u.department, '')) NOT LIKE '%client%'
         AND LOWER(COALESCE(r.name, '')) NOT LIKE '%super%'
       LIMIT 1`
    )
    if (users && users[0]) {
      const u = users[0]
      member = {
        id: String(u.id),
        name: u.full_name || "Team Member",
        role: u.role_name || u.department || "Marketer",
        email: u.email || "",
        payoutType: "percentage",
        payoutValue: 15,
        sharePercentage: 15,
        payoutAmount: Math.round((50000 + 5000) * 1.18 * 0.15),
      }
    }
  } catch (e) {
    console.warn("users lookup:", e.message)
    try {
      const [fallback] = await pool.execute(
        `SELECT id, full_name, email, department FROM users
         WHERE deleted_at IS NULL LIMIT 1`
      )
      if (fallback && fallback[0]) {
        const u = fallback[0]
        member = {
          id: String(u.id),
          name: u.full_name || "Team Member",
          role: u.department || "Marketer",
          email: u.email || "",
          payoutType: "percentage",
          payoutValue: 15,
          sharePercentage: 15,
          payoutAmount: Math.round((50000 + 5000) * 1.18 * 0.15),
        }
      }
    } catch (e2) {
      console.warn("users fallback:", e2.message)
    }
  }

  const today = new Date()
  const deadline = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  const baseAmount = 50000
  const setupCharge = 5000
  const discount = 0
  const gstRate = 18
  const taxable = baseAmount + setupCharge - discount
  const finalPrice = taxable + Math.round(taxable * (gstRate / 100))

  // Stable demo id so reruns upsert instead of duplicating
  const payload = {
    id: "dm_demo_digital_marketing",
    title: "Demo Digital Marketing Campaign",
    client: clientName,
    clientName,
    clientId: clientId ? String(clientId) : undefined,
    page: "Demo Brand Page",
    description: "Demo campaign created via digital marketing service API path.",
    startDate: ymd(today),
    deadline: ymd(deadline),
    baseAmount,
    setupCharge,
    discount,
    gstRate,
    gstAmount: Math.round(taxable * (gstRate / 100)),
    totalAmount: finalPrice,
    finalPrice,
    price: `₹${finalPrice.toLocaleString("en-IN")}`,
    status: "active",
    progress: 10,
    labels: ["Demo", "Active"],
    members: member ? [member] : [],
    companyId,
    createdBy: "super-admin-demo",
    paymentStatus: "Payment Pending",
  }

  console.log("Creating with companyId:", companyId, "client:", clientName, "member:", member?.name || "none")
  const saved = await dm.upsertCampaign(payload)
  console.log("CREATED_OK")
  console.log(JSON.stringify({ id: saved?.id, title: saved?.title, companyId: saved?.companyId, client: saved?.client, status: saved?.status, progress: saved?.progress }, null, 2))

  const list = await dm.listCampaigns({ companyId })
  const found = (list || []).find((c) => c.id === saved.id)
  console.log("LIST_VISIBLE:", Boolean(found), "listCount:", (list || []).length)

  process.exit(0)
}

main().catch((e) => {
  console.error("FAIL", e)
  process.exit(1)
})
