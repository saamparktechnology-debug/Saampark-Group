import { Task } from "../types"
import { filterGlobalDeletedItems, markGlobalItemDeleted } from "@/lib/storageSync"
import { recordActivityLog } from "@/services/activityLogService"
import { fetchTasksSql, upsertTaskSql, deleteTaskSql } from "@/lib/crmSqlApi"
import { normalizeCompanyId } from "../../leads/service/leadService"

export const initialTasks: Task[] = []

function notifyTasksUpdated() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event("storage"))
  window.dispatchEvent(new CustomEvent("saampark_data_synced"))
  window.dispatchEvent(new CustomEvent("saampark_tasks_updated"))
}

function resolveActiveScope(companyId?: string) {
  let activeBranch: string | undefined
  let activeCompany: string | undefined
  let activeSubBranch: string | undefined
  let activeBranchName: string | undefined
  let activeSubBranchName: string | undefined

  if (typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      const state = useAuthStore.getState()
      activeBranch = state.activeBranchId || state.user?.branchId || undefined
      activeCompany = state.activeCompanyId || state.user?.companyId || "tech"
      activeSubBranch = state.activeSubBranchId || (state.user as any)?.subBranchId || undefined

      if (activeBranch) {
        const ab = activeBranch
        const bObj = state.branches.find(
          (b: any) => b.id === ab || (b.name && b.name.toLowerCase() === ab.toLowerCase())
        )
        if (bObj) activeBranchName = bObj.name
      }
      if (activeSubBranch) {
        const asb = activeSubBranch
        const sbObj = state.subBranches.find(
          (sb: any) => sb.id === asb || (sb.name && sb.name.toLowerCase() === asb.toLowerCase())
        )
        if (sbObj) activeSubBranchName = sbObj.name
      }
    } catch {}
  }

  return {
    activeBranch,
    activeCompany: companyId || activeCompany || "tech",
    activeSubBranch,
    activeBranchName,
    activeSubBranchName,
  }
}

export const taskService = {
  getTasks: async (companyId?: string): Promise<Task[]> => {
    let targetComp = companyId
    if (!targetComp && typeof window !== "undefined") {
      try {
        const { useAuthStore } = require("@/store/useAuthStore")
        targetComp = useAuthStore.getState().activeCompanyId || undefined
      } catch {}
    }

    const scope =
      !targetComp || targetComp === "all"
        ? {}
        : { companyId: targetComp }

    const list = await fetchTasksSql(scope).catch(() => [])
    const filtered = (Array.isArray(list) ? list : []).filter((t) => {
      if (!t || !t.id) return false
      if (!targetComp || targetComp === "all") return true
      const rawComp = t.companyId || (t as any).company_id
      if (!rawComp) return false
      // Canonicalize so numeric id "4" matches slug "sourav-engineer-wala"
      return normalizeCompanyId(String(rawComp)) === normalizeCompanyId(String(targetComp))
    })

    return filterGlobalDeletedItems(filtered as Task[])
  },

  addTask: async (taskData: Omit<Task, "id"> & { id?: string }, companyId?: string): Promise<Task> => {
    const {
      activeBranch,
      activeCompany,
      activeSubBranch,
      activeBranchName,
      activeSubBranchName,
    } = resolveActiveScope(companyId)

    const effectiveComp = companyId || taskData.companyId || activeCompany || "tech"
    const effectiveBranch = (taskData as any).branchId || activeBranch || undefined
    const effectiveBranchName = (taskData as any).branchName || activeBranchName || undefined
    const effectiveSubBranch = (taskData as any).subBranchId || activeSubBranch || undefined
    const effectiveSubBranchName = (taskData as any).subBranchName || activeSubBranchName || undefined

    let nextId = taskData.id
    if (!nextId) {
      nextId = `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    }

    const newTask: Task = {
      ...taskData,
      id: nextId,
      companyId: effectiveComp,
      branchId: effectiveBranch,
      branchName: effectiveBranchName,
      subBranchId: effectiveSubBranch,
      subBranchName: effectiveSubBranchName,
    }

    const saved = (await upsertTaskSql(newTask)) as Task
    notifyTasksUpdated()

    recordActivityLog({
      type: "task",
      module: "Tasks",
      action: "Task Created",
      description: `Task "${saved.title}" assigned to ${saved.assignedTo || "Team Member"}`,
      companyId: saved.companyId,
      branchId: saved.branchId,
      branchName: saved.branchName,
      details: `Priority: ${saved.priority || "Normal"} | Deadline: ${saved.deadline || "None"}`,
    }).catch(() => {})

    return saved
  },

  addTasks: async (
    taskDataList: (Omit<Task, "id"> & { id?: string })[],
    companyId?: string
  ): Promise<Task[]> => {
    if (!taskDataList || taskDataList.length === 0) return []
    const effectiveComp = companyId || "tech"
    const created: Task[] = []

    for (const t of taskDataList) {
      const id = t.id || `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
      const payload: Task = {
        ...(t as Task),
        id,
        companyId: t.companyId || effectiveComp,
      }
      const saved = (await upsertTaskSql(payload)) as Task
      created.push(saved)
    }

    notifyTasksUpdated()
    return created
  },

  updateTask: async (id: string, updates: Partial<Task>, companyId?: string): Promise<Task> => {
    const strId = String(id)
    const currentAll = await taskService.getTasks("all").catch(() => [] as Task[])
    const foundInAll = currentAll.find((t) => String(t.id).toLowerCase().trim() === strId.toLowerCase().trim())

    const oldCompanyId = (foundInAll?.companyId || companyId || "tech").toLowerCase().trim()
    const newCompanyId = (updates.companyId || companyId || oldCompanyId).toLowerCase().trim()

    const updatedTask: Task = {
      id: String(id),
      title: updates.title || foundInAll?.title || "Task",
      startDate: updates.startDate || foundInAll?.startDate || "-",
      deadline: updates.deadline || foundInAll?.deadline || "-",
      status: updates.status || foundInAll?.status || "To do",
      priority: updates.priority || foundInAll?.priority || "Normal",
      assignedTo: updates.assignedTo || foundInAll?.assignedTo || "Team",
      ...foundInAll,
      ...updates,
      companyId: newCompanyId,
    } as Task

    const saved = (await upsertTaskSql(updatedTask)) as Task
    notifyTasksUpdated()

    const prevStatus = foundInAll?.status
    if (updates.status && updates.status !== prevStatus) {
      recordActivityLog({
        type: "task",
        module: "Tasks",
        action: `Task ${saved.status}`,
        description: `Task "${saved.title}" status changed to ${saved.status}`,
        companyId: saved.companyId,
        branchId: saved.branchId,
        branchName: saved.branchName,
        details: `Assigned To: ${saved.assignedTo || "Team"} | Priority: ${saved.priority || "Normal"}`,
      }).catch(() => {})
    }

    return saved
  },

  deleteTask: async (id: string, companyId?: string): Promise<void> => {
    const strId = String(id)
    markGlobalItemDeleted(strId, "tasks")

    const current = await taskService.getTasks(companyId || "all").catch(() => [] as Task[])
    const target = current.find((t) => String(t.id).toLowerCase().trim() === strId.toLowerCase().trim())

    await deleteTaskSql(strId)
    notifyTasksUpdated()

    recordActivityLog({
      type: "task",
      module: "Tasks",
      action: "Task Deleted",
      description: `Task "${target?.title || strId}" removed from the system`,
      companyId: target?.companyId || companyId,
      branchId: target?.branchId,
      branchName: target?.branchName,
    }).catch(() => {})
  },
}
