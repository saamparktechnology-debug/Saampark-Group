"use client"

import * as React from "react"
import { Plus, Pencil, Trash2, Eye, ChevronUp, ChevronDown } from "lucide-react"
import type { DigitalMarketingCampaign } from "../types"
import { updateDigitalMarketingCampaign } from "../service/digitalMarketingService"

interface DigitalMarketingListProps {
  campaigns: DigitalMarketingCampaign[]
  onOpenAddModal: () => void
  onOpenEditModal: (campaign: DigitalMarketingCampaign) => void
  onDeleteCampaign: (id: string) => void
  onSelectCampaignDetail: (campaign: DigitalMarketingCampaign, tab?: string) => void
  onCampaignUpdated?: (campaign: DigitalMarketingCampaign) => void
}

export function DigitalMarketingList({
  campaigns,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteCampaign,
  onSelectCampaignDetail,
  onCampaignUpdated,
}: DigitalMarketingListProps) {
  const [search, setSearch] = React.useState("")
  const [savingProgressId, setSavingProgressId] = React.useState<string | null>(null)

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return campaigns
    return campaigns.filter((c) => {
      const hay = `${c.title} ${c.client} ${c.page || ""} ${c.status}`.toLowerCase()
      return hay.includes(q)
    })
  }, [campaigns, search])

  const saveProgress = async (c: DigitalMarketingCampaign, next: number) => {
    const val = Math.min(100, Math.max(0, Math.round(next)))
    if (val === (c.progress || 0)) return
    setSavingProgressId(c.id)
    try {
      const updated = await updateDigitalMarketingCampaign(c.id, { progress: val })
      if (updated) {
        onCampaignUpdated?.(updated)
      } else {
        // optimistic local patch if service returns null
        onCampaignUpdated?.({ ...c, progress: val })
      }
    } finally {
      setSavingProgressId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Digital Marketing</h1>
          <p className="text-xs text-zinc-500">{filtered.length} campaign{filtered.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search title, client, page..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
          />
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus size={14} />
            Add Campaign
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-500">
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Page</th>
              <th className="py-3 px-4">Assign Team</th>
              <th className="py-3 px-4">Start Date</th>
              <th className="py-3 px-4">Deadline</th>
              <th className="py-3 px-4 w-32">Progress</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center text-zinc-400">
                  No digital marketing campaigns yet. Click Add Campaign to create one.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-zinc-50 dark:border-zinc-800/60 hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                >
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => onSelectCampaignDetail(c)}
                      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline text-left"
                    >
                      {c.title}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-700 dark:text-zinc-300">{c.client}</td>
                  <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400">{c.page || "—"}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex -space-x-1.5">
                      {(c.members || []).slice(0, 4).map((m) => (
                        <img
                          key={m.id}
                          src={
                            m.avatar ||
                            `https://api.dicebear.com/7.x/notionists/svg?seed=${m.name}`
                          }
                          alt={m.name}
                          title={`${m.name} (${m.role})`}
                          className="w-6 h-6 rounded-full border border-white dark:border-zinc-900 object-cover"
                        />
                      ))}
                      {(c.members || []).length === 0 && (
                        <span className="text-zinc-400">Unassigned</span>
                      )}
                      {(c.members || []).length > 4 && (
                        <span className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] flex items-center justify-center border border-white">
                          +{(c.members || []).length - 4}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-600">{c.startDate || "—"}</td>
                  <td className="py-3.5 px-4 font-mono text-zinc-600">{c.deadline || "—"}</td>
                  <td className="py-3.5 px-4 min-w-[140px]">
                    {/* Interactive progress — mirrors ProjectList range + click steppers */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 font-mono">
                          {c.progress || 0}%
                        </span>
                        <div className="flex flex-col border border-zinc-200 dark:border-zinc-700 rounded overflow-hidden bg-zinc-50 dark:bg-zinc-900">
                          <button
                            type="button"
                            disabled={savingProgressId === c.id || (c.progress || 0) >= 100}
                            onClick={(e) => {
                              e.stopPropagation()
                              void saveProgress(c, (c.progress || 0) + 1)
                            }}
                            className="px-1 py-0.5 text-zinc-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 disabled:opacity-40 cursor-pointer"
                            title="Increase progress 1%"
                            aria-label="Increase progress"
                          >
                            <ChevronUp size={11} strokeWidth={2.5} />
                          </button>
                          <button
                            type="button"
                            disabled={savingProgressId === c.id || (c.progress || 0) <= 0}
                            onClick={(e) => {
                              e.stopPropagation()
                              void saveProgress(c, (c.progress || 0) - 1)
                            }}
                            className="px-1 py-0.5 text-zinc-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 border-t border-zinc-200 dark:border-zinc-700 disabled:opacity-40 cursor-pointer"
                            title="Decrease progress 1%"
                            aria-label="Decrease progress"
                          >
                            <ChevronDown size={11} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                      <div className="w-28 bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden relative">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            c.status === "Completed" || c.status === "Finished"
                              ? "bg-emerald-500"
                              : "bg-blue-600"
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, c.progress || 0))}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={c.progress || 0}
                        disabled={savingProgressId === c.id}
                        onChange={(e) => {
                          const val = Number(e.target.value)
                          // Optimistic UI via parent cache after save
                          void saveProgress(c, val)
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-28 h-1 accent-blue-600 cursor-pointer block"
                        title="Adjust completion percentage (0% - 100%)"
                      />
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onSelectCampaignDetail(c)}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-blue-600 hover:bg-blue-50"
                        title="View"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenEditModal(c)}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-amber-600 hover:bg-amber-50"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete "${c.title}"?`)) onDeleteCampaign(c.id)
                        }}
                        className="p-1.5 rounded-md text-zinc-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
