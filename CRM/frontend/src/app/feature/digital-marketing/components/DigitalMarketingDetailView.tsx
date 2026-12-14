"use client"

import * as React from "react"
import {
  ArrowLeft,
  Clock,
  Pencil,
  Users,
  Megaphone,
  FileText,
  CheckSquare,
  LayoutGrid,
  Flag,
  GanttChart,
  StickyNote,
  FolderOpen,
  MessageSquare,
  Timer,
  Wallet,
} from "lucide-react"
import type { DigitalMarketingCampaign } from "../types"
import { EntityRelatedTabPanels } from "@/components/crm/EntityRelatedTabPanels"

interface DigitalMarketingDetailViewProps {
  campaigns: DigitalMarketingCampaign[]
  selectedCampaign: DigitalMarketingCampaign
  initialTab?: string
  onSelectCampaign: (c: DigitalMarketingCampaign) => void
  onBackToTable: () => void
  onOpenEditModal: (c: DigitalMarketingCampaign) => void
}

const STAFF_TABS = [
  "Overview",
  "Invoices",
  "Task List",
  "Kanban",
  "Milestones",
  "Gantt",
  "Notes",
  "Comments",
  "Timesheet",
  "Expenses",
] as const

function formatDisplayDate(v?: string) {
  if (!v || v === "-") return "—"
  return v
}

export function DigitalMarketingDetailView({
  campaigns,
  selectedCampaign,
  initialTab = "Overview",
  onSelectCampaign,
  onBackToTable,
  onOpenEditModal,
}: DigitalMarketingDetailViewProps) {
  const [activeTab, setActiveTab] = React.useState(initialTab)

  React.useEffect(() => {
    if (initialTab) setActiveTab(initialTab)
  }, [initialTab, selectedCampaign.id])

  const role =
    typeof window !== "undefined"
      ? String(
          (() => {
            try {
              return require("@/store/useAuthStore").useAuthStore.getState().user?.role || ""
            } catch {
              return ""
            }
          })(),
        ).toLowerCase()
      : ""
  const isAdmin =
    role.includes("super") ||
    role.includes("admin") ||
    role.includes("owner") ||
    role.includes("manager")

  const navTabs = React.useMemo(
    () => (isAdmin ? [...STAFF_TABS] : STAFF_TABS.filter((t) => t !== "Expenses")),
    [isAdmin],
  )

  const members = selectedCampaign.members || []
  const milestones = selectedCampaign.milestones || []
  const progress = selectedCampaign.progress || 0

  return (
    <div className="flex flex-col lg:flex-row gap-4 min-h-[70vh]">
      {/* Left campaign list */}
      <aside className="lg:w-64 shrink-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-3 py-2.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToTable}
            className="p-1.5 rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            title="Back to table"
          >
            <ArrowLeft size={16} />
          </button>
          <span className="text-xs font-bold text-zinc-700 dark:text-zinc-200">Campaigns</span>
        </div>
        <div className="overflow-y-auto flex-1 p-2 space-y-1">
          {campaigns.map((c) => {
            const active = c.id === selectedCampaign.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCampaign(c)}
                className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors ${
                  active
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold"
                    : "hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="truncate">{c.title}</div>
                <div className="text-[10px] text-zinc-400 truncate mt-0.5">
                  {c.client} {c.page ? `· ${c.page}` : ""}
                </div>
              </button>
            )
          })}
        </div>
      </aside>

      {/* Main detail canvas */}
      <div className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 flex flex-col overflow-hidden min-w-0">
        <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Megaphone size={12} />
              Digital Marketing
            </div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{selectedCampaign.title}</h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              {selectedCampaign.client}
              {selectedCampaign.page ? ` · Page: ${selectedCampaign.page}` : ""}
              {" · "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">{selectedCampaign.status}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEditModal(selectedCampaign)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 dark:bg-blue-950/50 rounded-lg hover:bg-blue-100"
          >
            <Pencil size={13} />
            Edit
          </button>
        </div>

        <div className="px-4 pt-2 flex gap-1 overflow-x-auto border-b border-zinc-100 dark:border-zinc-800">
          {navTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-[11px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {activeTab === "Overview" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5 flex flex-col items-center">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-zinc-100 dark:text-zinc-700 stroke-current"
                          strokeWidth="3.5"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-purple-500 stroke-current"
                          strokeWidth="3.5"
                          strokeDasharray={`${progress}, 100`}
                          strokeLinecap="round"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute text-xl font-bold">{progress}%</span>
                    </div>
                    <div className="w-full mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs space-y-1 text-zinc-500">
                      <div>
                        <strong className="text-zinc-700 dark:text-zinc-300">Start:</strong>{" "}
                        {formatDisplayDate(selectedCampaign.startDate)}
                      </div>
                      <div>
                        <strong className="text-zinc-700 dark:text-zinc-300">Deadline:</strong>{" "}
                        <span className="text-red-600 font-mono font-bold">
                          {formatDisplayDate(selectedCampaign.deadline)}
                        </span>
                      </div>
                      <div>
                        <strong className="text-zinc-700 dark:text-zinc-300">Status:</strong>{" "}
                        {selectedCampaign.status}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase">
                      <Megaphone size={14} />
                      Campaign Page
                    </div>
                    <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                      {selectedCampaign.page || "No page set"}
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {selectedCampaign.description || "No description yet."}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(selectedCampaign.labels || []).map((l) => (
                        <span
                          key={l}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-purple-50 dark:bg-purple-950/40 text-purple-700 border border-purple-200/70"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={18} className="text-zinc-400" />
                    <div>
                      <div className="text-xl font-bold">{selectedCampaign.totalHours || 0}</div>
                      <div className="text-[11px] text-zinc-400">Total hours worked</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5 space-y-3">
                  <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Flag size={14} /> Milestones
                  </h3>
                  {milestones.length === 0 ? (
                    <p className="text-xs text-zinc-400">No milestones yet.</p>
                  ) : (
                    <ul className="space-y-2">
                      {milestones.map((m) => (
                        <li
                          key={m.id}
                          className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800"
                        >
                          <div>
                            <div className="font-semibold">{m.title}</div>
                            <div className="text-[10px] text-zinc-400">{m.stage || "Stage"}</div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">
                            {m.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5 space-y-3">
                  <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Users size={14} /> Assigned Team
                  </h3>
                  {members.length === 0 ? (
                    <p className="text-xs text-zinc-400">No team assigned.</p>
                  ) : (
                    <div className="space-y-2">
                      {members.map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-zinc-100 dark:border-zinc-800"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={
                                m.avatar ||
                                `https://api.dicebear.com/7.x/notionists/svg?seed=${m.name}`
                              }
                              alt={m.name}
                              className="w-7 h-7 rounded-full object-cover"
                            />
                            <div className="min-w-0">
                              <div className="font-semibold text-xs truncate">{m.name}</div>
                              <div className="text-[10px] text-zinc-400 truncate">{m.role}</div>
                            </div>
                          </div>
                          <div className="text-[11px] font-bold text-purple-600 shrink-0">
                            {m.payoutType === "fixed"
                              ? `₹${(m.payoutAmount || m.payoutValue || 0).toLocaleString("en-IN")}`
                              : `${m.sharePercentage ?? m.payoutValue ?? 0}%`}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-zinc-100 dark:border-zinc-800 p-5 space-y-2">
                  <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Billing</h3>
                  <div className="text-2xl font-bold font-mono text-zinc-900 dark:text-zinc-100">
                    {selectedCampaign.price}
                  </div>
                  <div className="text-[11px] text-zinc-500 space-y-1 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    {selectedCampaign.baseAmount != null && (
                      <div className="flex justify-between">
                        <span>Base</span>
                        <span>₹{Number(selectedCampaign.baseAmount).toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    {selectedCampaign.setupCharge != null && (
                      <div className="flex justify-between">
                        <span>Setup</span>
                        <span>₹{Number(selectedCampaign.setupCharge).toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    {selectedCampaign.discount != null && (
                      <div className="flex justify-between">
                        <span>Discount</span>
                        <span>-₹{Number(selectedCampaign.discount).toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>GST</span>
                      <span>{selectedCampaign.gstRate ?? 18}%</span>
                    </div>
                    <div className="flex justify-between font-semibold text-zinc-800 dark:text-zinc-200">
                      <span>Payment</span>
                      <span>{selectedCampaign.paymentStatus || "Payment Pending"}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("Invoices")}
                    className="w-full mt-2 text-xs font-semibold text-blue-600 hover:underline text-left"
                  >
                    View invoices →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Invoices" && (
            <EmptyTab
              icon={<FileText size={22} />}
              title="Invoices"
              body="Linked invoices for this campaign will appear here. Create invoices from Sales and attach the campaign title."
            />
          )}
          {activeTab !== "Overview" && activeTab !== "Invoices" && (
            <EntityRelatedTabPanels
              tab={activeTab}
              entityType="digital_marketing"
              entityId={String(selectedCampaign.id)}
              entityTitle={String(selectedCampaign.title || "")}
              companyId={selectedCampaign.companyId || "tech"}
              branchId={selectedCampaign.branchId}
              subBranchId={selectedCampaign.subBranchId}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function EmptyTab({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode
  title: string
  body: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-6">
      <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 mb-3">
        {icon}
      </div>
      <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">{title}</h3>
      <p className="text-xs text-zinc-500 mt-1 max-w-md">{body}</p>
    </div>
  )
}
