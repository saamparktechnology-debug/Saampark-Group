import { api } from "@/lib/api"

function unwrap<T>(res: any): T {
  const d = res?.data
  if (d?.data !== undefined) return d.data as T
  return d as T
}

export type CrmScope = {
  companyId?: string
  branchId?: string
  subBranchId?: string
}

export async function fetchLeadsSql(scope: CrmScope = {}): Promise<any[]> {
  const q = new URLSearchParams()
  if (scope.companyId) q.set("companyId", scope.companyId)
  if (scope.branchId) q.set("branchId", scope.branchId)
  if (scope.subBranchId) q.set("subBranchId", scope.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/leads${qs ? `?${qs}` : ""}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertLeadSql(lead: any): Promise<any> {
  const id = lead?.id
  if (id) {
    const res = await api.put(`/crm/leads/${encodeURIComponent(String(id))}`, lead)
    return unwrap<any>(res) || lead
  }
  const res = await api.post(`/crm/leads`, lead)
  return unwrap<any>(res) || lead
}

export async function deleteLeadSql(id: string): Promise<void> {
  await api.delete(`/crm/leads/${encodeURIComponent(id)}`)
}

export async function fetchClientsSql(scope: CrmScope = {}): Promise<any[]> {
  const q = new URLSearchParams()
  if (scope.companyId) q.set("companyId", scope.companyId)
  if (scope.branchId) q.set("branchId", scope.branchId)
  if (scope.subBranchId) q.set("subBranchId", scope.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/clients${qs ? `?${qs}` : ""}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertClientSql(client: any): Promise<any> {
  const id = client?.id
  if (id) {
    const res = await api.put(`/crm/clients/${encodeURIComponent(String(id))}`, client)
    return unwrap<any>(res) || client
  }
  const res = await api.post(`/crm/clients`, client)
  return unwrap<any>(res) || client
}

export async function deleteClientSql(id: string): Promise<void> {
  await api.delete(`/crm/clients/${encodeURIComponent(id)}`)
}

export async function fetchTasksSql(scope: CrmScope = {}): Promise<any[]> {
  const q = new URLSearchParams()
  if (scope.companyId) q.set("companyId", scope.companyId)
  if (scope.branchId) q.set("branchId", scope.branchId)
  if (scope.subBranchId) q.set("subBranchId", scope.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/tasks${qs ? `?${qs}` : ""}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertTaskSql(task: any): Promise<any> {
  const id = task?.id
  if (id) {
    const res = await api.put(`/crm/tasks/${encodeURIComponent(String(id))}`, task)
    return unwrap<any>(res) || task
  }
  const res = await api.post(`/crm/tasks`, task)
  return unwrap<any>(res) || task
}

export async function deleteTaskSql(id: string): Promise<void> {
  await api.delete(`/crm/tasks/${encodeURIComponent(id)}`)
}

export async function fetchProjectsSql(scope: CrmScope = {}): Promise<any[]> {
  const q = new URLSearchParams()
  if (scope.companyId) q.set("companyId", scope.companyId)
  if (scope.branchId) q.set("branchId", scope.branchId)
  if (scope.subBranchId) q.set("subBranchId", scope.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/projects${qs ? `?${qs}` : ""}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertProjectSql(project: any): Promise<any> {
  const id = project?.id
  if (id) {
    const res = await api.put(`/crm/projects/${encodeURIComponent(String(id))}`, project)
    return unwrap<any>(res) || project
  }
  const res = await api.post(`/crm/projects`, project)
  return unwrap<any>(res) || project
}

export async function deleteProjectSql(id: string): Promise<void> {
  await api.delete(`/crm/projects/${encodeURIComponent(id)}`)
}

export async function fetchDigitalMarketingSql(scope: CrmScope = {}): Promise<any[]> {
  const q = new URLSearchParams()
  if (scope.companyId) q.set("companyId", scope.companyId)
  if (scope.branchId) q.set("branchId", scope.branchId)
  if (scope.subBranchId) q.set("subBranchId", scope.subBranchId)
  const qs = q.toString()
  const res = await api.get(`/crm/digital-marketing${qs ? `?${qs}` : ""}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function upsertDigitalMarketingSql(campaign: any): Promise<any> {
  const id = campaign?.id
  if (id) {
    const res = await api.put(`/crm/digital-marketing/${encodeURIComponent(String(id))}`, campaign)
    return unwrap<any>(res) || campaign
  }
  const res = await api.post(`/crm/digital-marketing`, campaign)
  return unwrap<any>(res) || campaign
}

export async function deleteDigitalMarketingSql(id: string): Promise<void> {
  await api.delete(`/crm/digital-marketing/${encodeURIComponent(id)}`)
}

export type EntityTabKind = "notes" | "comments" | "timesheets" | "expenses" | "milestones" | "tasks"

const ENTITY_PATH: Record<Exclude<EntityTabKind, "tasks">, string> = {
  notes: "entity-notes",
  comments: "entity-comments",
  timesheets: "entity-timesheets",
  expenses: "entity-expenses",
  milestones: "entity-milestones",
}

export async function fetchEntityTabSql(
  kind: Exclude<EntityTabKind, "tasks">,
  opts: { entityType: string; entityId: string; companyId?: string },
): Promise<any[]> {
  const q = new URLSearchParams()
  q.set("entityType", opts.entityType)
  q.set("entityId", opts.entityId)
  if (opts.companyId) q.set("companyId", opts.companyId)
  const res = await api.get(`/crm/${ENTITY_PATH[kind]}?${q.toString()}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function createEntityTabSql(
  kind: Exclude<EntityTabKind, "tasks">,
  payload: any,
): Promise<any> {
  const res = await api.post(`/crm/${ENTITY_PATH[kind]}`, payload)
  return unwrap<any>(res) || payload
}

export async function updateEntityTabSql(
  kind: Exclude<EntityTabKind, "tasks">,
  id: string,
  payload: any,
): Promise<any> {
  const res = await api.put(`/crm/${ENTITY_PATH[kind]}/${encodeURIComponent(id)}`, payload)
  return unwrap<any>(res) || payload
}

export async function deleteEntityTabSql(
  kind: Exclude<EntityTabKind, "tasks">,
  id: string,
): Promise<void> {
  await api.delete(`/crm/${ENTITY_PATH[kind]}/${encodeURIComponent(id)}`)
}

export async function fetchEntityTasksSql(opts: {
  entityType: string
  entityId: string
  companyId?: string
}): Promise<any[]> {
  const q = new URLSearchParams()
  q.set("entityType", opts.entityType)
  q.set("entityId", opts.entityId)
  if (opts.companyId) q.set("companyId", opts.companyId)
  const res = await api.get(`/crm/entity-tasks?${q.toString()}`)
  const data = unwrap<any[]>(res)
  return Array.isArray(data) ? data : []
}

export async function createEntityTaskSql(payload: any): Promise<any> {
  const res = await api.post(`/crm/entity-tasks`, payload)
  return unwrap<any>(res) || payload
}

export async function updateEntityTaskSql(id: string, payload: any): Promise<any> {
  const res = await api.put(`/crm/entity-tasks/${encodeURIComponent(id)}`, payload)
  return unwrap<any>(res) || payload
}

export async function deleteEntityTaskSql(id: string): Promise<void> {
  await api.delete(`/crm/entity-tasks/${encodeURIComponent(id)}`)
}
