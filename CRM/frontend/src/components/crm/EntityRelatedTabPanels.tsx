"use client"

/**
 * Shared SQL-backed tabs for ProjectDetailView + DigitalMarketingDetailView.
 * Notes / Comments / Timesheet / Expenses / Milestones / Tasks (list+kanban) / Gantt (derived).
 * No Files tab. No app_data.
 */
import * as React from "react"
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
  Check,
  StickyNote,
  MessageSquare,
  Timer,
  Wallet,
  Flag,
  CheckSquare,
  LayoutGrid,
  GanttChart,
  Calendar,
} from "lucide-react"
import {
  fetchEntityTabSql,
  createEntityTabSql,
  updateEntityTabSql,
  deleteEntityTabSql,
  fetchEntityTasksSql,
  createEntityTaskSql,
  updateEntityTaskSql,
  deleteEntityTaskSql,
} from "@/lib/crmSqlApi"
import { formatDisplayDate } from "@/lib/utils"

export interface EntityRelatedTabPanelsProps {
  tab: string
  entityType: "project" | "digital_marketing"
  entityId: string
  entityTitle: string
  companyId?: string
  branchId?: string
  subBranchId?: string
}

type Kind = "notes" | "comments" | "timesheets" | "expenses" | "milestones"

function normalizeTab(tab: string): string {
  if (tab === "Timesheets") return "Timesheet"
  if (tab === "Tasks List" || tab === "Task List") return "Task List"
  if (tab === "Tasks Kanban") return "Kanban"
  return tab
}

export function EntityRelatedTabPanels({
  tab,
  entityType,
  entityId,
  entityTitle,
  companyId = "tech",
  branchId,
  subBranchId,
}: EntityRelatedTabPanelsProps) {
  const t = normalizeTab(tab)
  const scope = React.useMemo(
    () => ({
      entityType,
      entityId,
      companyId,
      branchId,
      subBranchId,
      entityTitle,
    }),
    [entityType, entityId, companyId, branchId, subBranchId, entityTitle],
  )

  if (t === "Notes") return <NotesTab scope={scope} />
  if (t === "Comments") return <CommentsTab scope={scope} />
  if (t === "Timesheet") return <TimesheetsTab scope={scope} />
  if (t === "Expenses") return <ExpensesTab scope={scope} />
  if (t === "Milestones") return <MilestonesTab scope={scope} />
  if (t === "Task List") return <TasksTab scope={scope} mode="list" />
  if (t === "Kanban") return <TasksTab scope={scope} mode="kanban" />
  if (t === "Gantt") return <GanttTab scope={scope} />
  return null
}

type Scope = {
  entityType: string
  entityId: string
  companyId?: string
  branchId?: string
  subBranchId?: string
  entityTitle: string
}

function useEntityList(kind: Kind, scope: Scope) {
  const [items, setItems] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(false)

  const reload = React.useCallback(async () => {
    setLoading(true)
    try {
      const rows = await fetchEntityTabSql(kind, {
        entityType: scope.entityType,
        entityId: scope.entityId,
        companyId: scope.companyId,
      })
      setItems(rows)
    } finally {
      setLoading(false)
    }
  }, [kind, scope.entityType, scope.entityId, scope.companyId])

  React.useEffect(() => {
    void reload()
  }, [reload])

  return { items, setItems, loading, reload }
}

function Toolbar({
  title,
  icon,
  onAdd,
  onRefresh,
  loading,
  addLabel,
  hideAdd,
}: {
  title: string
  icon: React.ReactNode
  onAdd?: () => void
  onRefresh: () => void
  loading?: boolean
  addLabel?: string
  hideAdd?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2 mb-3">
      <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
        {icon}
        {title}
      </h3>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onRefresh}
          className="p-1.5 rounded-md text-zinc-400 hover:text-blue-600 hover:bg-blue-50"
          title="Refresh"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
        </button>
        {!hideAdd && onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus size={13} />
            {addLabel || "Add"}
          </button>
        )}
      </div>
    </div>
  )
}

function Empty({ label }: { label: string }) {
  return (
    <div className="py-10 text-center text-xs text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
      No {label} yet. Click Add to create one.
    </div>
  )
}

function ModalShell({
  title,
  onClose,
  onSave,
  saving,
  children,
}: {
  title: string
  onClose: () => void
  onSave: () => void
  saving?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
          <h4 className="text-sm font-bold">{title}</h4>
          <button type="button" onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            <X size={16} />
          </button>
        </div>
        <div className="p-4 space-y-3 text-xs">{children}</div>
        <div className="flex justify-end gap-2 px-4 py-3 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
          <button type="button" onClick={onClose} className="px-3 py-1.5 border rounded-lg text-xs">
            Cancel
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="inline-flex items-center gap-1 px-4 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg disabled:opacity-50"
          >
            <Check size={14} />
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

const fieldCls =
  "w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md"

function NotesTab({ scope }: { scope: Scope }) {
  const { items, loading, reload } = useEntityList("notes", scope)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [title, setTitle] = React.useState("")
  const [body, setBody] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  const openAdd = () => {
    setEditing(null)
    setTitle("")
    setBody("")
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setTitle(row.title || "")
    setBody(row.body || "")
    setOpen(true)
  }

  const save = async () => {
    if (!title.trim() && !body.trim()) return
    setSaving(true)
    try {
      const payload = {
        ...scope,
        title: title.trim() || "Note",
        body,
      }
      if (editing?.id) await updateEntityTabSql("notes", editing.id, payload)
      else await createEntityTabSql("notes", payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Toolbar
        title="Notes"
        icon={<StickyNote size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Note"
      />
      {loading && !items.length ? (
        <div className="py-8 text-center text-xs text-zinc-400">Loading…</div>
      ) : !items.length ? (
        <Empty label="notes" />
      ) : (
        <div className="space-y-2">
          {items.map((n) => (
            <div
              key={n.id}
              className="p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold">{n.title || "Untitled"}</div>
                  <p className="text-zinc-500 mt-1 whitespace-pre-wrap">{n.body || "—"}</p>
                  <div className="text-[10px] text-zinc-400 mt-1">{n.createdBy || ""}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button type="button" onClick={() => openEdit(n)} className="p-1 text-zinc-400 hover:text-blue-600">
                    <Pencil size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (confirm("Delete this note?")) {
                        await deleteEntityTabSql("notes", n.id)
                        await reload()
                      }
                    }}
                    className="p-1 text-zinc-400 hover:text-rose-600"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {open && (
        <ModalShell title={editing ? "Edit Note" : "Add Note"} onClose={() => setOpen(false)} onSave={() => void save()} saving={saving}>
          <label className="block space-y-1">
            <span className="text-zinc-500 font-medium">Title</span>
            <input className={fieldCls} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500 font-medium">Body</span>
            <textarea className={fieldCls} rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
          </label>
        </ModalShell>
      )}
    </div>
  )
}

function CommentsTab({ scope }: { scope: Scope }) {
  const { items, loading, reload } = useEntityList("comments", scope)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [text, setText] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  const openAdd = () => {
    setEditing(null)
    setText("")
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setText(row.text || "")
    setOpen(true)
  }

  const save = async () => {
    if (!text.trim()) return
    setSaving(true)
    try {
      const payload = { ...scope, text: text.trim() }
      if (editing?.id) await updateEntityTabSql("comments", editing.id, payload)
      else await createEntityTabSql("comments", payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Toolbar
        title="Comments"
        icon={<MessageSquare size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Comment"
      />
      {!items.length && !loading ? (
        <Empty label="comments" />
      ) : (
        <div className="space-y-2">
          {items.map((c) => (
            <div
              key={c.id}
              className="p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 text-xs flex justify-between gap-2"
            >
              <div>
                <p className="whitespace-pre-wrap text-zinc-700 dark:text-zinc-200">{c.text}</p>
                <div className="text-[10px] text-zinc-400 mt-1">{c.createdBy || ""}</div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button type="button" onClick={() => openEdit(c)} className="p-1 text-zinc-400 hover:text-blue-600">
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (confirm("Delete comment?")) {
                      await deleteEntityTabSql("comments", c.id)
                      await reload()
                    }
                  }}
                  className="p-1 text-zinc-400 hover:text-rose-600"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {open && (
        <ModalShell
          title={editing ? "Edit Comment" : "Add Comment"}
          onClose={() => setOpen(false)}
          onSave={() => void save()}
          saving={saving}
        >
          <textarea className={fieldCls} rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment…" />
        </ModalShell>
      )}
    </div>
  )
}

function TimesheetsTab({ scope }: { scope: Scope }) {
  const { items, loading, reload } = useEntityList("timesheets", scope)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [date, setDate] = React.useState("")
  const [hours, setHours] = React.useState("1")
  const [description, setDescription] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  const openAdd = () => {
    setEditing(null)
    setDate(new Date().toISOString().slice(0, 10))
    setHours("1")
    setDescription("")
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setDate(String(row.date || "").slice(0, 10))
    setHours(String(row.hours ?? 1))
    setDescription(row.description || "")
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const payload = {
        ...scope,
        date,
        hours: Number(hours) || 0,
        description,
        userId: scope.companyId,
      }
      if (editing?.id) await updateEntityTabSql("timesheets", editing.id, payload)
      else await createEntityTabSql("timesheets", payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Toolbar
        title="Timesheet"
        icon={<Timer size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Timesheet"
      />
      {!items.length && !loading ? (
        <Empty label="timesheet entries" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-zinc-100 dark:border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-zinc-500">
                <th className="py-2 px-3">Date</th>
                <th className="py-2 px-3">Hours</th>
                <th className="py-2 px-3">Description</th>
                <th className="py-2 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id} className="border-b border-zinc-50 dark:border-zinc-800/60">
                  <td className="py-2 px-3 font-mono">{String(r.date || "").slice(0, 10)}</td>
                  <td className="py-2 px-3 font-bold">{r.hours}</td>
                  <td className="py-2 px-3 text-zinc-500">{r.description || "—"}</td>
                  <td className="py-2 px-3 text-right">
                    <button type="button" onClick={() => openEdit(r)} className="p-1 text-zinc-400 hover:text-blue-600">
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm("Delete timesheet?")) {
                          await deleteEntityTabSql("timesheets", r.id)
                          await reload()
                        }
                      }}
                      className="p-1 text-zinc-400 hover:text-rose-600"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <ModalShell
          title={editing ? "Edit Timesheet" : "Add Timesheet"}
          onClose={() => setOpen(false)}
          onSave={() => void save()}
          saving={saving}
        >
          <label className="block space-y-1">
            <span className="text-zinc-500">Date</span>
            <input type="date" className={fieldCls} value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Hours</span>
            <input type="number" min={0} step={0.25} className={fieldCls} value={hours} onChange={(e) => setHours(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Description</span>
            <textarea className={fieldCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
        </ModalShell>
      )}
    </div>
  )
}

function ExpensesTab({ scope }: { scope: Scope }) {
  const { items, loading, reload } = useEntityList("expenses", scope)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [title, setTitle] = React.useState("")
  const [amount, setAmount] = React.useState("")
  const [category, setCategory] = React.useState("")
  const [date, setDate] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  const openAdd = () => {
    setEditing(null)
    setTitle("")
    setAmount("")
    setCategory("")
    setDate(new Date().toISOString().slice(0, 10))
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setTitle(row.title || "")
    setAmount(String(row.amount ?? ""))
    setCategory(row.category || "")
    setDate(String(row.date || "").slice(0, 10))
    setOpen(true)
  }

  const save = async () => {
    if (!title.trim()) return
    setSaving(true)
    try {
      const payload = {
        ...scope,
        title: title.trim(),
        amount: Number(amount) || 0,
        category,
        date: date || null,
      }
      if (editing?.id) await updateEntityTabSql("expenses", editing.id, payload)
      else await createEntityTabSql("expenses", payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Toolbar
        title="Expenses"
        icon={<Wallet size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Expense"
      />
      {!items.length && !loading ? (
        <Empty label="expenses" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-zinc-100 dark:border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-zinc-500">
                <th className="py-2 px-3">Title</th>
                <th className="py-2 px-3">Category</th>
                <th className="py-2 px-3">Amount</th>
                <th className="py-2 px-3">Date</th>
                <th className="py-2 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id} className="border-b border-zinc-50 dark:border-zinc-800/60">
                  <td className="py-2 px-3 font-medium">{r.title}</td>
                  <td className="py-2 px-3">{r.category || "—"}</td>
                  <td className="py-2 px-3 font-mono">₹{Number(r.amount || 0).toLocaleString("en-IN")}</td>
                  <td className="py-2 px-3 font-mono">{String(r.date || "").slice(0, 10) || "—"}</td>
                  <td className="py-2 px-3 text-right">
                    <button type="button" onClick={() => openEdit(r)} className="p-1 text-zinc-400 hover:text-blue-600">
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm("Delete expense?")) {
                          await deleteEntityTabSql("expenses", r.id)
                          await reload()
                        }
                      }}
                      className="p-1 text-zinc-400 hover:text-rose-600"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <ModalShell
          title={editing ? "Edit Expense" : "Add Expense"}
          onClose={() => setOpen(false)}
          onSave={() => void save()}
          saving={saving}
        >
          <label className="block space-y-1">
            <span className="text-zinc-500">Title</span>
            <input className={fieldCls} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Amount (₹)</span>
            <input type="number" min={0} className={fieldCls} value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Category</span>
            <input className={fieldCls} value={category} onChange={(e) => setCategory(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Date</span>
            <input type="date" className={fieldCls} value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
        </ModalShell>
      )}
    </div>
  )
}

function MilestonesTab({ scope }: { scope: Scope }) {
  const { items, loading, reload } = useEntityList("milestones", scope)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [title, setTitle] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [dueDate, setDueDate] = React.useState("")
  const [status, setStatus] = React.useState("Pending")
  const [saving, setSaving] = React.useState(false)

  const openAdd = () => {
    setEditing(null)
    setTitle("")
    setDescription("")
    setDueDate("")
    setStatus("Pending")
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setTitle(row.title || "")
    setDescription(row.description || "")
    setDueDate(row.dueDate || "")
    setStatus(row.status || "Pending")
    setOpen(true)
  }

  const save = async () => {
    if (!title.trim()) return
    setSaving(true)
    try {
      const payload = {
        ...scope,
        title: title.trim(),
        description,
        dueDate,
        status,
        sortOrder: editing?.sortOrder ?? items.length,
      }
      if (editing?.id) await updateEntityTabSql("milestones", editing.id, payload)
      else await createEntityTabSql("milestones", payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Toolbar
        title="Milestones"
        icon={<Flag size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Milestone"
      />
      {!items.length && !loading ? (
        <Empty label="milestones" />
      ) : (
        <ul className="space-y-2">
          {items.map((m) => (
            <li
              key={m.id}
              className="flex items-center justify-between gap-2 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 text-xs"
            >
              <div>
                <div className="font-semibold">{m.title}</div>
                <div className="text-zinc-400 mt-0.5">
                  {m.status}
                  {m.dueDate ? ` · due ${m.dueDate}` : ""}
                </div>
                {m.description && <p className="text-zinc-500 mt-1">{m.description}</p>}
              </div>
              <div className="flex gap-1 shrink-0">
                <button type="button" onClick={() => openEdit(m)} className="p-1 text-zinc-400 hover:text-blue-600">
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (confirm("Delete milestone?")) {
                      await deleteEntityTabSql("milestones", m.id)
                      await reload()
                    }
                  }}
                  className="p-1 text-zinc-400 hover:text-rose-600"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {open && (
        <ModalShell
          title={editing ? "Edit Milestone" : "Add Milestone"}
          onClose={() => setOpen(false)}
          onSave={() => void save()}
          saving={saving}
        >
          <label className="block space-y-1">
            <span className="text-zinc-500">Title</span>
            <input className={fieldCls} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Description</span>
            <textarea className={fieldCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Due date</span>
            <input className={fieldCls} value={dueDate} onChange={(e) => setDueDate(e.target.value)} placeholder="YYYY-MM-DD" />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Status</span>
            <select className={fieldCls} value={status} onChange={(e) => setStatus(e.target.value)}>
              {["Pending", "In Progress", "Completed", "Hold"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </ModalShell>
      )}
    </div>
  )
}

function TasksTab({ scope, mode }: { scope: Scope; mode: "list" | "kanban" }) {
  const [items, setItems] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<any | null>(null)
  const [title, setTitle] = React.useState("")
  const [status, setStatus] = React.useState("To do")
  const [priority, setPriority] = React.useState("Normal")
  const [deadline, setDeadline] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [saving, setSaving] = React.useState(false)

  const reload = React.useCallback(async () => {
    setLoading(true)
    try {
      const rows = await fetchEntityTasksSql({
        entityType: scope.entityType,
        entityId: scope.entityId,
        companyId: scope.companyId,
      })
      setItems(rows)
    } finally {
      setLoading(false)
    }
  }, [scope.entityType, scope.entityId, scope.companyId])

  React.useEffect(() => {
    void reload()
  }, [reload])

  const openAdd = () => {
    setEditing(null)
    setTitle("")
    setStatus("To do")
    setPriority("Normal")
    setDeadline("")
    setDescription("")
    setOpen(true)
  }
  const openEdit = (row: any) => {
    setEditing(row)
    setTitle(row.title || "")
    setStatus(row.status || "To do")
    setPriority(row.priority || "Normal")
    setDeadline(row.deadline || "")
    setDescription(row.description || "")
    setOpen(true)
  }

  const save = async () => {
    if (!title.trim()) return
    setSaving(true)
    try {
      const payload = {
        ...scope,
        title: title.trim(),
        status,
        priority,
        deadline,
        description,
        entityTitle: scope.entityTitle,
      }
      if (editing?.id) await updateEntityTaskSql(editing.id, payload)
      else await createEntityTaskSql(payload)
      setOpen(false)
      await reload()
    } finally {
      setSaving(false)
    }
  }

  const columns = ["To do", "In progress", "Review", "Done"]

  return (
    <div>
      <Toolbar
        title={mode === "kanban" ? "Kanban" : "Task List"}
        icon={mode === "kanban" ? <LayoutGrid size={14} /> : <CheckSquare size={14} />}
        onAdd={openAdd}
        onRefresh={() => void reload()}
        loading={loading}
        addLabel="Add Task"
      />
      {!items.length && !loading ? (
        <Empty label="tasks" />
      ) : mode === "list" ? (
        <div className="overflow-x-auto rounded-xl border border-zinc-100 dark:border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-zinc-500">
                <th className="py-2 px-3">Title</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3">Priority</th>
                <th className="py-2 px-3">Deadline</th>
                <th className="py-2 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id} className="border-b border-zinc-50 dark:border-zinc-800/60">
                  <td className="py-2 px-3 font-medium">{t.title}</td>
                  <td className="py-2 px-3">{t.status}</td>
                  <td className="py-2 px-3">{t.priority}</td>
                  <td className="py-2 px-3 font-mono">{t.deadline || "—"}</td>
                  <td className="py-2 px-3 text-right">
                    <button type="button" onClick={() => openEdit(t)} className="p-1 text-zinc-400 hover:text-blue-600">
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (confirm("Delete task?")) {
                          await deleteEntityTaskSql(t.id)
                          await reload()
                        }
                      }}
                      className="p-1 text-zinc-400 hover:text-rose-600"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {columns.map((col) => (
            <div key={col} className="rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 p-2 min-h-[160px]">
              <div className="text-[10px] font-bold uppercase text-zinc-500 mb-2 px-1">{col}</div>
              <div className="space-y-2">
                {items
                  .filter((t) => String(t.status || "").toLowerCase() === col.toLowerCase())
                  .map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => openEdit(t)}
                      className="w-full text-left p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs hover:border-blue-300"
                    >
                      <div className="font-semibold truncate">{t.title}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{t.priority}</div>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {open && (
        <ModalShell title={editing ? "Edit Task" : "Add Task"} onClose={() => setOpen(false)} onSave={() => void save()} saving={saving}>
          <label className="block space-y-1">
            <span className="text-zinc-500">Title</span>
            <input className={fieldCls} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="block space-y-1">
              <span className="text-zinc-500">Status</span>
              <select className={fieldCls} value={status} onChange={(e) => setStatus(e.target.value)}>
                {columns.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-zinc-500">Priority</span>
              <select className={fieldCls} value={priority} onChange={(e) => setPriority(e.target.value)}>
                {["Low", "Normal", "High", "Urgent"].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-zinc-500">Deadline</span>
            <input className={fieldCls} value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder="YYYY-MM-DD" />
          </label>
          <label className="block space-y-1">
            <span className="text-zinc-500">Description</span>
            <textarea className={fieldCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
        </ModalShell>
      )}
    </div>
  )
}

function GanttTab({ scope }: { scope: Scope }) {
  const [tasks, setTasks] = React.useState<any[]>([])
  const [milestones, setMilestones] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(false)

  const reload = React.useCallback(async () => {
    setLoading(true)
    try {
      const [t, m] = await Promise.all([
        fetchEntityTasksSql({
          entityType: scope.entityType,
          entityId: scope.entityId,
          companyId: scope.companyId,
        }),
        fetchEntityTabSql("milestones", {
          entityType: scope.entityType,
          entityId: scope.entityId,
          companyId: scope.companyId,
        }),
      ])
      setTasks(t)
      setMilestones(m)
    } finally {
      setLoading(false)
    }
  }, [scope.entityType, scope.entityId, scope.companyId])

  React.useEffect(() => {
    void reload()
  }, [reload])

  const rows = [
    ...tasks.map((t, i) => ({
      id: t.id,
      label: t.title,
      kind: "task" as const,
      deadline: t.deadline,
      index: i,
    })),
    ...milestones.map((m, i) => ({
      id: m.id,
      label: m.title,
      kind: "milestone" as const,
      deadline: m.dueDate,
      index: tasks.length + i,
    })),
  ]

  return (
    <div>
      <Toolbar
        title="Gantt"
        icon={<GanttChart size={14} />}
        onRefresh={() => void reload()}
        loading={loading}
        hideAdd
      />
      <p className="text-[10px] text-zinc-400 mb-3 -mt-1">
        Timeline derived from entity tasks + milestones (no separate gantt table). Use Task List / Milestones to add
        items.
      </p>
      {!rows.length ? (
        <Empty label="timeline items" />
      ) : (
        <div className="bg-white dark:bg-zinc-900 border rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold border-b pb-2">
            <Calendar size={14} className="text-blue-600" />
            Timeline
          </div>
          {rows.map((r) => {
            const widthPct = 30 + (r.index * 7) % 50
            const offsetPct = (r.index * 12) % 40
            return (
              <div key={r.id} className="grid grid-cols-12 gap-2 text-xs items-center">
                <div className="col-span-4 truncate font-medium">
                  <span className="text-[10px] text-zinc-400 uppercase mr-1">{r.kind}</span>
                  {r.label}
                </div>
                <div className="col-span-8 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 relative overflow-hidden">
                  <div
                    style={{ left: `${offsetPct}%`, width: `${widthPct}%` }}
                    className={`absolute top-1 bottom-1 rounded text-white text-[10px] flex items-center px-2 truncate ${
                      r.kind === "milestone" ? "bg-purple-600" : "bg-blue-600"
                    }`}
                  >
                    {r.deadline ? formatDisplayDate(String(r.deadline).slice(0, 10)) : "—"}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
