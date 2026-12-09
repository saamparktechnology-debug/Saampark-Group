import { api } from "@/lib/api"
import type { Lead } from "@/features/leads/types"

function unwrap<T>(res: any): T {
  const d = res?.data
  if (d?.data !== undefined) return d.data as T
  return d as T
}

export async function fetchLeadsFromSql(params?: {
  companyId?: string
  branchId?: string
  subBranchId?: string
}): Promise<Lead[]> {
  const q = new URLSearchParams()
  if (params?.companyId) q.set("companyId", params.companyId)
  if (params?.branchId) q.set("branchId", params.branchId)
  if (params?.subBranchId) q.set("subBranchId", params.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/leads${qs ? `?${qs}` : ""}`)
  const data = unwrap<Lead[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertLeadToSql(lead: Lead): Promise<Lead> {
  const res = await api.put(`/crm/leads/${encodeURIComponent(lead.id)}`, lead)
  return unwrap<Lead>(res) || lead
}

export async function createLeadInSql(lead: Lead): Promise<Lead> {
  const res = await api.post(`/crm/leads`, lead)
  return unwrap<Lead>(res) || lead
}

export async function deleteLeadInSql(id: string): Promise<void> {
  await api.delete(`/crm/leads/${encodeURIComponent(id)}`)
}
