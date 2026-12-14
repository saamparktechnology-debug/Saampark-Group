import { Project, ProjectMilestone, ActivityItem } from "../types"
import { markGlobalItemDeleted, filterGlobalDeletedItems, fetchModuleDataFromDB, saveModuleDataToDB } from "@/lib/storageSync"
import { sendProjectCompletionEmailNotification } from "@/services/emailNotificationService"
import { recordActivityLog } from "@/services/activityLogService"
import { fetchProjectsSql, upsertProjectSql, deleteProjectSql } from "@/lib/crmSqlApi"
import { normalizeCompanyId } from "@/app/feature/leads/service/leadService"

export const initialProjects: Project[] = []

function notifyProjectsUpdated() {
  if (typeof window === "undefined") return
  window.dispatchEvent(new Event("storage"))
  window.dispatchEvent(new CustomEvent("saampark_data_synced"))
  window.dispatchEvent(new CustomEvent("saampark_projects_updated"))
}

function normalizeProject(p: any): Project {
  const rawTitle = String(p?.title || "").trim()
  const cleanTitle =
    rawTitle && rawTitle.toLowerCase() !== "project" && rawTitle.toLowerCase() !== "untitled project"
      ? rawTitle
      : p?.name || p?.service || p?.projectName || p?.category || "Client Project"

  const rawClient = String(p?.client || "").trim()
  const cleanClient =
    rawClient && rawClient.toLowerCase() !== "client"
      ? rawClient
      : p?.clientName || p?.customer || p?.customerName || p?.primaryContact || "Client"

  return {
    ...p,
    id: String(p?.id || ""),
    title: String(cleanTitle),
    client: String(cleanClient),
    clientName: String(cleanClient),
    startDate: p?.startDate || p?.billDate || p?.date || "-",
    deadline: p?.deadline || p?.dueDate || "-",
    labels: Array.isArray(p?.labels) ? p.labels : [],
    members: Array.isArray(p?.members) ? p.members : [],
    milestones: Array.isArray(p?.milestones) ? p.milestones : [],
    activityLogs: Array.isArray(p?.activityLogs) ? p.activityLogs : [],
    taskBreakdown: p?.taskBreakdown || { todo: 0, inProgress: 0, review: 0, done: 0 },
    progress: typeof p?.progress === "number" ? p.progress : 0,
    status: p?.status || "Open",
    price: String(p?.price || (p?.totalAmount ? `₹${Number(p.totalAmount).toLocaleString("en-IN")}` : "₹0")),
  }
}

export const getProjects = async (companyId?: string): Promise<Project[]> => {
  let targetComp = companyId
  if (!targetComp && typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      targetComp = useAuthStore.getState().activeCompanyId || undefined
    } catch {}
  }

  const scope = !targetComp || targetComp === "all" ? {} : { companyId: targetComp }
  const list = await fetchProjectsSql(scope).catch(() => [])
  const map = new Map<string, Project>()
  const canonicalTarget =
    targetComp && targetComp !== "all" ? normalizeCompanyId(String(targetComp)) : null

  for (const p of Array.isArray(list) ? list : []) {
    if (!p || !p.id) continue
    if (canonicalTarget) {
      const pComp = p.companyId || (p as any).company || targetComp
      // Canonicalize so numeric id "4" matches slug "sourav-engineer-wala"
      if (normalizeCompanyId(String(pComp)) !== canonicalTarget) continue
    }
    map.set(String(p.id).toLowerCase().trim(), normalizeProject({ ...p, companyId: p.companyId || targetComp }))
  }

  // Auto-sync project records from invoices if not present (persist to SQL)
  if (targetComp && targetComp !== "all") {
    try {
      const { getInvoices } = await import("@/app/feature/sales/invoices/service/invoiceService")
      const companyInvoices = await getInvoices(targetComp)
      let hasRepaired = false

      for (const inv of Array.isArray(companyInvoices) ? companyInvoices : []) {
        const projTitle = String(
          inv.project ||
            (inv.items && inv.items[0]?.serviceName) ||
            inv.primaryCategory ||
            inv.category ||
            "Client Project"
        ).trim()
        if (!projTitle) continue

        const clientName = String(
          inv.client ||
            inv.clientName ||
            (inv as any).customer ||
            (inv as any).customerName ||
            (inv as any).primaryContact ||
            "Client"
        ).trim()

        const startDate = inv.billDate || inv.invoiceDate || (inv as any).date || "-"
        const deadline = inv.dueDate || (inv as any).validTill || "-"
        const invIdNorm = String(inv.id || (inv as any).invoiceNumber || "")
          .toUpperCase()
          .trim()

        const existingProjectForInvoice = Array.from(map.values()).find(
          (p) =>
            (p.invoiceId && String(p.invoiceId).toUpperCase().trim() === invIdNorm) ||
            (p.invoiceNumber && String(p.invoiceNumber).toUpperCase().trim() === invIdNorm) ||
            (p.id &&
              String(p.id).toLowerCase().trim() ===
                `prj_inv_${String(inv.id).toLowerCase().replace(/[^a-z0-9]/g, "_")}`)
        )

        if (!existingProjectForInvoice) {
          const synId = `prj_inv_${String(inv.id).toLowerCase().replace(/[^a-z0-9]/g, "_")}`
          const synProject = normalizeProject({
            id: synId,
            title: projTitle,
            client: clientName,
            clientName: clientName,
            clientEmail: inv.clientEmail,
            clientPhone: inv.clientPhone,
            companyId: inv.companyId || targetComp,
            branchId: inv.branchId,
            branchName: (inv as any).branchName,
            price: inv.totalInvoiced || `₹${(inv as any).total || 0}`,
            paidAmount: (inv as any).paymentReceived || (inv as any).paidAmount || "₹0",
            dueAmount: inv.due || "₹0",
            status: (inv as any).projectStatus || "Open",
            progress: 0,
            paymentStatus:
              inv.status === "Fully paid"
                ? "Paid"
                : inv.status === "Partially paid"
                  ? "Partially Paid"
                  : "Payment Pending",
            invoiceId: inv.id,
            invoiceNumber: (inv as any).invoiceNumber || inv.id,
            category: inv.primaryCategory || inv.category || "Development",
            labels: [inv.status || "Active"],
            milestones: [],
            members: [],
            activityLogs: [],
            taskBreakdown: { todo: 0, inProgress: 1, review: 0, done: 0 },
            startDate,
            deadline,
          } as any)
          map.set(synId, synProject)
          await upsertProjectSql(synProject).catch(() => {})
          hasRepaired = true
        } else {
          let changed = false
          const currTitle = String(existingProjectForInvoice.title || "").trim()
          if (!currTitle || currTitle.toLowerCase() === "project" || currTitle.toLowerCase() === "untitled project") {
            existingProjectForInvoice.title = projTitle
            changed = true
          }
          const currClient = String(existingProjectForInvoice.client || "").trim()
          if (!currClient || currClient.toLowerCase() === "client") {
            existingProjectForInvoice.client = clientName
            ;(existingProjectForInvoice as any).clientName = clientName
            changed = true
          }
          if (!existingProjectForInvoice.startDate || existingProjectForInvoice.startDate === "-") {
            existingProjectForInvoice.startDate = startDate
            changed = true
          }
          if (!existingProjectForInvoice.deadline || existingProjectForInvoice.deadline === "-") {
            existingProjectForInvoice.deadline = deadline
            changed = true
          }
          if (!(existingProjectForInvoice as any).clientEmail && inv.clientEmail) {
            ;(existingProjectForInvoice as any).clientEmail = inv.clientEmail
            changed = true
          }
          if (!(existingProjectForInvoice as any).clientPhone && inv.clientPhone) {
            ;(existingProjectForInvoice as any).clientPhone = inv.clientPhone
            changed = true
          }
          if (!(existingProjectForInvoice as any).branchId && inv.branchId) {
            ;(existingProjectForInvoice as any).branchId = inv.branchId
            changed = true
          }
          if (!(existingProjectForInvoice as any).branchName && (inv as any).branchName) {
            ;(existingProjectForInvoice as any).branchName = (inv as any).branchName
            changed = true
          }
          if (!existingProjectForInvoice.category && (inv.primaryCategory || inv.category)) {
            existingProjectForInvoice.category = inv.primaryCategory || inv.category
            changed = true
          }

          existingProjectForInvoice.price = inv.totalInvoiced || `₹${(inv as any).total || 0}`
          if ((inv as any).paymentReceived !== undefined) {
            existingProjectForInvoice.paidAmount = (inv as any).paymentReceived
          }
          if (inv.due !== undefined) {
            existingProjectForInvoice.dueAmount = inv.due as any
          }
          if (inv.status === "Fully paid") {
            existingProjectForInvoice.paymentStatus = "Paid"
            changed = true
          } else if (inv.status === "Partially paid") {
            existingProjectForInvoice.paymentStatus = "Partially Paid"
            changed = true
          }

          if (changed) {
            await upsertProjectSql(existingProjectForInvoice).catch(() => {})
            hasRepaired = true
          }
        }
      }

      if (hasRepaired) notifyProjectsUpdated()
    } catch (err) {
      console.warn("Invoice project sync note:", err)
    }
  }

  return filterGlobalDeletedItems(Array.from(map.values())).map(normalizeProject)
}

export const addProject = async (project: Omit<Project, "id">, companyId?: string): Promise<Project> => {
  let targetComp = companyId
  if (!targetComp && typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      targetComp = useAuthStore.getState().activeCompanyId || undefined
    } catch {}
  }
  const effectiveComp = !targetComp || targetComp === "all" ? "tech" : targetComp

  const newId = `prj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`

  let activeBranch: string | undefined
  let activeSubBranch: string | undefined
  let activeBranchName: string | undefined
  if (typeof window !== "undefined") {
    try {
      const { useAuthStore } = require("@/store/useAuthStore")
      const state = useAuthStore.getState()
      activeBranch = state.activeBranchId || state.user?.branchId || undefined
      activeSubBranch = state.activeSubBranchId || (state.user as any)?.subBranchId || undefined
      if (activeBranch) {
        const bObj = state.branches.find((b: any) => b.id === activeBranch)
        if (bObj) activeBranchName = bObj.name
      }
    } catch {}
  }

  const newProject: Project = {
    ...project,
    id: newId,
    companyId: effectiveComp,
    branchId: (project as any).branchId || activeBranch || undefined,
    branchName: (project as any).branchName || activeBranchName || undefined,
    subBranchId: (project as any).subBranchId || activeSubBranch || undefined,
    starred: false,
    totalHours: 0,
    members: project.members || [],
    taskBreakdown: { todo: 0, inProgress: 0, review: 0, done: 0 },
    activityLogs: [
      {
        id: `act-${Date.now()}`,
        user: project.billedBy || "Admin",
        timestamp: "Just now",
        action: "Created",
        title: `Project "${project.title}" created`,
        badge: "Project",
      },
    ],
  }

  const saved = normalizeProject(await upsertProjectSql(newProject))
  notifyProjectsUpdated()

  recordActivityLog({
    type: "project",
    module: "Projects",
    action: "Project Launched",
    description: `Project "${saved.title}" launched for client "${saved.client || "Client"}"`,
    companyId: saved.companyId,
    branchId: saved.branchId,
    branchName: saved.branchName,
    details: `Deadline: ${saved.deadline || "N/A"} | Value: ${saved.price || "₹0"}`,
  }).catch(() => {})

  return saved
}

export const syncLinkedOrdersWithProject = async (
  projectTitle: string,
  projectId: string,
  projectStatus: string,
  companyId?: string
) => {
  try {
    const { getOrders, updateOrder } = await import("@/app/feature/sales/orders/service/orderService")
    const orders = await getOrders(companyId || "all").catch(() => [])
    const pTitleNorm = (projectTitle || "").toLowerCase().trim()
    const pIdNorm = String(projectId || "").toLowerCase().trim()

    let targetOrderStatus: "Pending" | "Processing" | "Completed" | "Cancelled" = "Processing"
    const normStatus = (projectStatus || "").toLowerCase().trim()

    if (normStatus === "completed" || normStatus === "finished") {
      targetOrderStatus = "Completed"
    } else if (normStatus === "canceled" || normStatus === "cancelled") {
      targetOrderStatus = "Cancelled"
    } else if (normStatus === "on hold" || normStatus === "pending" || normStatus === "not started") {
      targetOrderStatus = "Pending"
    } else {
      targetOrderStatus = "Processing"
    }

    for (const ord of orders) {
      const ordProj = (ord.project || "").toLowerCase().trim()
      const ordId = String(ord.id || "").toLowerCase().trim()
      const isMatch =
        ordProj === pTitleNorm ||
        ordId === pIdNorm ||
        (pTitleNorm && ordProj.includes(pTitleNorm)) ||
        (ordProj && pTitleNorm.includes(ordProj))

      if (isMatch && ord.status !== targetOrderStatus) {
        await updateOrder(ord.id, { status: targetOrderStatus }, companyId)
      }
    }
  } catch (err) {
    console.warn("Failed to sync orders with project status:", err)
  }
}

const resolveCompanyKey = (raw?: string | null): string | undefined => {
  const s = String(raw || "").toLowerCase().trim()
  if (!s || s === "all") return undefined
  return s
}

export const updateProject = async (
  id: string,
  updates: Partial<Project>,
  companyId?: string,
  baseProject?: Project | null
): Promise<Project> => {
  const strId = String(id).toLowerCase().trim()
  let foundInAll: Project | undefined = baseProject ? normalizeProject(baseProject) : undefined

  if (!foundInAll) {
    try {
      const sqlList = await fetchProjectsSql({})
      const hit = (Array.isArray(sqlList) ? sqlList : []).find(
        (p) => String(p?.id || "").toLowerCase().trim() === strId
      )
      if (hit) foundInAll = normalizeProject(hit)
    } catch {
      foundInAll = undefined
    }
  }

  const oldCompanyId = resolveCompanyKey(foundInAll?.companyId) || resolveCompanyKey(companyId) || "tech"
  const newCompanyId =
    resolveCompanyKey(updates.companyId) || resolveCompanyKey(companyId) || oldCompanyId

  const prevStatus = foundInAll?.status
  const hasBranchKey = Object.prototype.hasOwnProperty.call(updates, "branchId")
  const hasSubBranchKey = Object.prototype.hasOwnProperty.call(updates, "subBranchId")
  const updatedProj: Project = {
    ...foundInAll,
    ...updates,
    id: String(id),
    title:
      updates.title ||
      (foundInAll?.title && foundInAll.title !== "Project"
        ? foundInAll.title
        : (updates as any).projectName || (updates as any).category || "Client Project"),
    client:
      updates.client ||
      (updates as any).clientName ||
      (foundInAll?.client && foundInAll.client !== "Client" ? foundInAll.client : "Client"),
    clientName:
      updates.client ||
      (updates as any).clientName ||
      (foundInAll?.client && foundInAll.client !== "Client" ? foundInAll.client : "Client"),
    startDate: updates.startDate || foundInAll?.startDate || "-",
    deadline: updates.deadline || foundInAll?.deadline || "-",
    companyId: newCompanyId,
    // Company shift: allow clearing branch/sub-branch instead of keeping old values
    branchId: hasBranchKey ? ((updates as any).branchId || undefined) : (foundInAll as any)?.branchId,
    branchName: hasBranchKey ? ((updates as any).branchName || undefined) : (foundInAll as any)?.branchName,
    branchCode: hasBranchKey ? ((updates as any).branchCode || undefined) : (foundInAll as any)?.branchCode,
    subBranchId: hasSubBranchKey ? ((updates as any).subBranchId || undefined) : (foundInAll as any)?.subBranchId,
    subBranchName: hasSubBranchKey ? ((updates as any).subBranchName || undefined) : (foundInAll as any)?.subBranchName,
  } as Project

  const saved = normalizeProject(await upsertProjectSql(updatedProj))
  notifyProjectsUpdated()

  if (updates.status && updates.status !== prevStatus) {
    syncLinkedOrdersWithProject(saved.title, saved.id, updates.status, newCompanyId).catch(() => null)
    recordActivityLog({
      type: "project",
      module: "Projects",
      action: `Project ${updates.status}`,
      description: `Project "${saved.title}" status changed to ${updates.status}`,
      companyId: saved.companyId,
      branchId: saved.branchId,
      branchName: saved.branchName,
      details: `Client: ${saved.client || "Client"} | Progress: ${saved.progress || 0}%`,
    }).catch(() => {})
  }

  if (updates.status === "Completed" && prevStatus !== "Completed") {
    sendProjectCompletionEmailNotification(saved).catch(() => null)
  }
  return saved
}

export const addOrUpdateProjectMilestone = async (
  projectId: string,
  milestone: ProjectMilestone,
  userName: string = "Developer",
  companyId?: string
): Promise<Project> => {
  const current = await getProjects(companyId)
  const idx = current.findIndex((p) => String(p.id).toLowerCase().trim() === String(projectId).toLowerCase().trim())
  if (idx === -1) throw new Error("Project not found")

  const target = current[idx]
  const existingMilestones = target.milestones || []
  const mIdx = existingMilestones.findIndex((m) => m.id === milestone.id)

  let updatedMilestones: ProjectMilestone[] = []
  if (mIdx !== -1) {
    updatedMilestones = existingMilestones.map((m) => (m.id === milestone.id ? milestone : m))
  } else {
    updatedMilestones = [...existingMilestones, milestone]
  }

  const totalM = updatedMilestones.length
  const completedM = updatedMilestones.filter((m) => m.status === "Completed").length
  const newProgress = totalM > 0 ? Math.round((completedM / totalM) * 100) : target.progress
  const newStatus = newProgress === 100 ? "Completed" : newProgress > 0 ? "In Progress" : target.status

  const newActivity: ActivityItem = {
    id: `act_${Date.now()}`,
    user: userName,
    timestamp: "Just now",
    action: milestone.status === "Completed" ? "Completed" : "Updated",
    title: `${milestone.title} (${milestone.status})${milestone.notes ? `: ${milestone.notes}` : ""}`,
    badge: milestone.stage,
  }

  const updatedProj: Project = {
    ...target,
    milestones: updatedMilestones,
    progress: newProgress,
    status: newStatus as any,
    activityLogs: [newActivity, ...(target.activityLogs || [])],
  }

  const saved = await updateProject(projectId, updatedProj, companyId || target.companyId)

  if (newStatus !== target.status) {
    syncLinkedOrdersWithProject(saved.title, saved.id, newStatus, companyId).catch(() => null)
  }

  if (newStatus === "Completed" && target.status !== "Completed") {
    sendProjectCompletionEmailNotification(saved).catch(() => null)
  }

  return saved
}

export const deleteProject = async (id: string, companyId?: string): Promise<boolean> => {
  const strId = String(id).toLowerCase().trim()
  await markGlobalItemDeleted(strId, "projects")

  const allProjects = await getProjects("all").catch(() => [] as Project[])
  const targetProject = allProjects.find((p) => String(p.id).toLowerCase().trim() === strId)
  const projTitleNorm = targetProject?.title ? targetProject.title.toLowerCase().trim() : ""
  const clientNameNorm = targetProject?.client ? targetProject.client.toLowerCase().trim() : ""

  await deleteProjectSql(String(id))

  if (projTitleNorm) {
    try {
      const { getInvoices, deleteInvoice } = await import("@/app/feature/sales/invoices/service/invoiceService")
      const invoices = await getInvoices()
      const matchingInvoices = invoices.filter(
        (i) =>
          (i.project && i.project.toLowerCase().trim() === projTitleNorm) ||
          (clientNameNorm &&
            i.client &&
            i.client.toLowerCase().trim() === clientNameNorm &&
            i.project &&
            i.project.toLowerCase().trim().includes(projTitleNorm))
      )
      for (const inv of matchingInvoices) {
        await deleteInvoice(inv.id)
      }

      const orders = await fetchModuleDataFromDB<any[]>("orders", [])
      const remainingOrders = orders.filter((o) => {
        const oProj = (o.project || "").toLowerCase().trim()
        const oMatch =
          oProj === projTitleNorm || matchingInvoices.some((i) => i.id === o.invoiceId || i.id === o.orderNumber)
        if (oMatch) {
          markGlobalItemDeleted(String(o.id || o.orderNumber), "orders")
          return false
        }
        return true
      })
      await saveModuleDataToDB("orders", remainingOrders)

      const { getPayments, deletePayment } = await import("@/app/feature/sales/payments/service/paymentService")
      const payments = await getPayments()
      const matchingPayments = payments.filter((p) => {
        const pProj = (p.project || "").toLowerCase().trim()
        const pInv = (p.invoiceId || "").toLowerCase().trim()
        return pProj === projTitleNorm || matchingInvoices.some((i) => i.id.toLowerCase().trim() === pInv)
      })
      for (const pay of matchingPayments) {
        await deletePayment(pay.id)
      }

      if (clientNameNorm) {
        const { getClients, saveStoredClient } = await import("@/app/feature/clients/service/clientService")
        const clients = await getClients()
        const targetClient = clients.find((c) => c.name.toLowerCase().trim() === clientNameNorm)
        if (targetClient) {
          const removedInvoiced = matchingInvoices.reduce(
            (sum, inv) => sum + (parseInt((inv.totalInvoiced || "0").replace(/[^0-9]/g, "")) || 0),
            0
          )
          const removedPaid = matchingInvoices.reduce(
            (sum, inv) => sum + (parseInt((inv.paymentReceived || "0").replace(/[^0-9]/g, "")) || 0),
            0
          )
          const removedDue = matchingInvoices.reduce(
            (sum, inv) => sum + (parseInt((inv.due || "0").replace(/[^0-9]/g, "")) || 0),
            0
          )

          const currInvoiced = parseInt((targetClient.totalInvoiced || "0").replace(/[^0-9]/g, "")) || 0
          const currPaid = parseInt((targetClient.paymentReceived || "0").replace(/[^0-9]/g, "")) || 0
          const currDue = parseInt((targetClient.due || "0").replace(/[^0-9]/g, "")) || 0
          const currProjectsCount = targetClient.projectsCount || 1

          await saveStoredClient(
            {
              ...targetClient,
              projectsCount: Math.max(0, currProjectsCount - 1),
              totalInvoiced: `₹${Math.max(0, currInvoiced - removedInvoiced).toLocaleString("en-IN")}`,
              paymentReceived: `₹${Math.max(0, currPaid - removedPaid).toLocaleString("en-IN")}`,
              due: `₹${Math.max(0, currDue - removedDue).toLocaleString("en-IN")}`,
            },
            targetProject?.companyId || companyId
          )
        }
      }
    } catch (err) {
      console.warn("Error during cascading project deletion:", err)
    }
  }

  notifyProjectsUpdated()
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("saampark_invoices_updated"))
    window.dispatchEvent(new CustomEvent("saampark_orders_updated"))
  }

  recordActivityLog({
    type: "project",
    module: "Projects",
    action: "Project Deleted",
    description: `Project "${targetProject?.title || id}" deleted from the system`,
    companyId: targetProject?.companyId || companyId,
    branchId: targetProject?.branchId,
    branchName: targetProject?.branchName,
  }).catch(() => {})

  return true
}
