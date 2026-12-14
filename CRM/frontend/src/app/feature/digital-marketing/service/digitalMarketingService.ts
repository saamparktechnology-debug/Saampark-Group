import {
  fetchDigitalMarketingSql,
  upsertDigitalMarketingSql,
  deleteDigitalMarketingSql,
} from "@/lib/crmSqlApi"
import { normalizeCompanyId } from "@/app/feature/leads/service/leadService"
import type { DigitalMarketingCampaign } from "../types"

function notifyUpdated() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event("storage"))
  window.dispatchEvent(new CustomEvent("saampark_data_synced"))
  window.dispatchEvent(new CustomEvent("saampark_digital_marketing_updated"))
}

function normalizeCampaign(p: any): DigitalMarketingCampaign {
  const rawTitle = String(p?.title || "").trim()
  const cleanTitle = rawTitle || "Digital Marketing Campaign"
  const rawClient = String(p?.client || p?.clientName || "").trim()
  const cleanClient = rawClient || "Client"

  return {
    ...p,
    id: String(p?.id || ""),
    title: cleanTitle,
    client: cleanClient,
    clientName: cleanClient,
    page: p?.page != null ? String(p.page) : "",
    startDate: p?.startDate || "-",
    deadline: p?.deadline || "-",
    labels: Array.isArray(p?.labels) ? p.labels : [],
    members: Array.isArray(p?.members) ? p.members : [],
    milestones: Array.isArray(p?.milestones) ? p.milestones : [],
    activityLogs: Array.isArray(p?.activityLogs) ? p.activityLogs : [],
    taskBreakdown: p?.taskBreakdown || { todo: 0, inProgress: 0, review: 0, done: 0 },
    progress: typeof p?.progress === "number" ? p.progress : 0,
    status: p?.status || "Open",
    price: String(
      p?.price ||
        (p?.totalAmount || p?.finalPrice
          ? `₹${Number(p.totalAmount || p.finalPrice).toLocaleString("en-IN")}`
          : "₹0"),
    ),
  }
}

export const getDigitalMarketingCampaigns = async (
  companyId?: string,
): Promise<DigitalMarketingCampaign[]> => {
  let targetComp = companyId
  if (!targetComp && typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      targetComp = useAuthStore.getState().activeCompanyId || undefined
    } catch {}
  }

  const scope = !targetComp || targetComp === "all" ? {} : { companyId: targetComp }
  const list = await fetchDigitalMarketingSql(scope).catch(() => [])
  const map = new Map<string, DigitalMarketingCampaign>()
  const canonicalTarget =
    targetComp && targetComp !== "all" ? normalizeCompanyId(String(targetComp)) : null

  for (const p of Array.isArray(list) ? list : []) {
    if (!p || !p.id) continue
    if (canonicalTarget) {
      const pComp = p.companyId || targetComp
      if (normalizeCompanyId(String(pComp)) !== canonicalTarget) continue
    }
    map.set(
      String(p.id).toLowerCase().trim(),
      normalizeCampaign({ ...p, companyId: p.companyId || targetComp }),
    )
  }

  return Array.from(map.values())
}

export const addDigitalMarketingCampaign = async (
  campaign: Omit<DigitalMarketingCampaign, "id">,
  companyId?: string,
): Promise<DigitalMarketingCampaign> => {
  let targetComp = companyId
  if (!targetComp && typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      targetComp = useAuthStore.getState().activeCompanyId || undefined
    } catch {}
  }
  const effectiveComp = !targetComp || targetComp === "all" ? "tech" : targetComp

  const newId = `dm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  const payload: DigitalMarketingCampaign = {
    ...campaign,
    id: newId,
    companyId: effectiveComp,
    members: campaign.members || [],
    labels: campaign.labels || ["Active"],
    progress: campaign.progress ?? 0,
    status: campaign.status || "Open",
    taskBreakdown: { todo: 0, inProgress: 0, review: 0, done: 0 },
    activityLogs: [
      {
        id: `act-${Date.now()}`,
        user: campaign.billedBy || "Admin",
        timestamp: "Just now",
        action: "Created",
        title: `Campaign "${campaign.title}" created`,
        badge: "Digital Marketing",
      },
    ],
  }

  const saved = normalizeCampaign(await upsertDigitalMarketingSql(payload))
  notifyUpdated()
  return saved
}

export const updateDigitalMarketingCampaign = async (
  id: string,
  updates: Partial<DigitalMarketingCampaign>,
  companyId?: string,
): Promise<DigitalMarketingCampaign | null> => {
  const all = await getDigitalMarketingCampaigns(companyId || "all")
  const found = all.find((c) => String(c.id) === String(id))
  if (!found) return null
  const merged = { ...found, ...updates, id: found.id }
  const saved = normalizeCampaign(await upsertDigitalMarketingSql(merged))
  notifyUpdated()
  return saved
}

export const deleteDigitalMarketingCampaign = async (id: string): Promise<boolean> => {
  await deleteDigitalMarketingSql(String(id))
  notifyUpdated()
  return true
}

export const getDigitalMarketingById = async (
  id: string,
): Promise<DigitalMarketingCampaign | null> => {
  const all = await getDigitalMarketingCampaigns("all")
  return all.find((c) => String(c.id) === String(id)) || null
}
