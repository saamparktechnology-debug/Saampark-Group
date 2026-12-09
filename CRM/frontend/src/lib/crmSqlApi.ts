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
