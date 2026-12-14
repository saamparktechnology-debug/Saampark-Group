"use client"

import * as React from "react"
import { X, Check, Search } from "lucide-react"
import type { DigitalMarketingCampaign, DigitalMarketingMember } from "../types"
import { updateDigitalMarketingCampaign } from "../service/digitalMarketingService"
import { getUsers } from "@/app/feature/users/service/userService"
import { UserService } from "@/services/apiServices"
import { executeWithFeedback } from "@/store/useActionFeedbackStore"

interface EditDigitalMarketingModalProps {
  isOpen: boolean
  campaign: DigitalMarketingCampaign | null
  onClose: () => void
  onCampaignUpdated: (c: DigitalMarketingCampaign) => void
}

export function EditDigitalMarketingModal({
  isOpen,
  campaign,
  onClose,
  onCampaignUpdated,
}: EditDigitalMarketingModalProps) {
  const [title, setTitle] = React.useState("")
  const [client, setClient] = React.useState("")
  const [page, setPage] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [startDate, setStartDate] = React.useState("")
  const [deadline, setDeadline] = React.useState("")
  const [status, setStatus] = React.useState("Open")
  const [progress, setProgress] = React.useState(0)
  const [labels, setLabels] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const [selectedMemberIds, setSelectedMemberIds] = React.useState<string[]>([])
  const [memberShares, setMemberShares] = React.useState<Record<string, number>>({})
  const [memberPayoutTypes, setMemberPayoutTypes] = React.useState<
    Record<string, "percentage" | "fixed">
  >({})
  const [memberAmounts, setMemberAmounts] = React.useState<Record<string, number>>({})
  const [memberSearchQuery, setMemberSearchQuery] = React.useState("")
  const [teamMembers, setTeamMembers] = React.useState<any[]>([])

  const numericComputedPrice = React.useMemo(() => {
    if (!campaign) return 0
    if (typeof campaign.totalAmount === "number" && campaign.totalAmount > 0) return campaign.totalAmount
    if (typeof campaign.finalPrice === "number" && campaign.finalPrice > 0) return campaign.finalPrice
    if (typeof campaign.baseAmount === "number" && campaign.baseAmount > 0) {
      const setup = typeof campaign.setupCharge === "number" ? campaign.setupCharge : 0
      const disc = typeof campaign.discount === "number" ? campaign.discount : 0
      const gst = typeof campaign.gstRate === "number" ? campaign.gstRate : 18
      const taxable = Math.max(0, campaign.baseAmount + setup - disc)
      return taxable + Math.round(taxable * (gst / 100))
    }
    return parseFloat(String(campaign.price || "").replace(/[^0-9.]/g, "")) || 0
  }, [campaign])

  React.useEffect(() => {
    if (!isOpen) return
    Promise.all([
      getUsers("all").catch(() => []),
      UserService.getTeamMembers().catch(() => []),
    ])
      .then(([dbUsers, apiUsers]) => {
        const combined = [
          ...(Array.isArray(dbUsers) ? dbUsers : []),
          ...(Array.isArray(apiUsers) ? apiUsers : []),
        ]
        const unique = new Map<string, any>()
        for (const u of combined) {
          if (!u) continue
          const role = (u.role || u.role_name || "").toLowerCase().trim()
          const email = String(u.email || "").toLowerCase().trim()
          const isClient = role.includes("client")
          const isAdmin =
            role.includes("admin") ||
            role.includes("super") ||
            email.includes("superadmin") ||
            email === "saampark.official@gmail.com"
          const isInactive = u.status === "Inactive"
          const uId = String(u.id || u._id || u.email)
          if (!isClient && !isAdmin && !isInactive && !unique.has(uId.toLowerCase())) {
            unique.set(uId.toLowerCase(), {
              id: uId,
              name: u.name || u.full_name || "Team Member",
              role: u.role || u.role_name || u.department || "Developer",
              email: u.email || "",
              avatar:
                u.avatarUrl ||
                u.avatar_url ||
                u.avatar ||
                `https://api.dicebear.com/7.x/notionists/svg?seed=${u.name || u.full_name || uId}`,
            })
          }
        }
        setTeamMembers(Array.from(unique.values()))
      })
      .catch(() => {})
  }, [isOpen])

  React.useEffect(() => {
    if (!campaign || !isOpen) return
    setTitle(campaign.title || "")
    setClient(campaign.client || "")
    setPage(campaign.page || "")
    setDescription(campaign.description || "")
    setStartDate(campaign.startDate === "-" ? "" : campaign.startDate || "")
    setDeadline(campaign.deadline === "-" ? "" : campaign.deadline || "")
    setStatus(campaign.status || "Open")
    setProgress(campaign.progress || 0)
    setLabels((campaign.labels || []).join(", "))
    setMemberSearchQuery("")

    // Pre-fill Assign Team from existing campaign.members
    const existing = Array.isArray(campaign.members) ? campaign.members : []
    const ids: string[] = []
    const shares: Record<string, number> = {}
    const payoutTypes: Record<string, "percentage" | "fixed"> = {}
    const amounts: Record<string, number> = {}

    for (const m of existing) {
      if (!m) continue
      const id = String(m.id)
      ids.push(id)
      const pType = m.payoutType === "fixed" ? "fixed" : "percentage"
      payoutTypes[id] = pType
      const share =
        typeof m.sharePercentage === "number"
          ? m.sharePercentage
          : pType === "percentage" && typeof m.payoutValue === "number"
            ? m.payoutValue
            : 15
      shares[id] = share
      const amt =
        typeof m.payoutAmount === "number"
          ? m.payoutAmount
          : pType === "fixed" && typeof m.payoutValue === "number"
            ? m.payoutValue
            : Math.round((numericComputedPrice * share) / 100) || 5000
      amounts[id] = amt
    }

    setSelectedMemberIds(ids)
    setMemberShares(shares)
    setMemberPayoutTypes(payoutTypes)
    setMemberAmounts(amounts)

    // Ensure selected members appear in the picker list even if fetch filters them out
    if (existing.length > 0) {
      setTeamMembers((prev) => {
        const map = new Map(prev.map((t) => [String(t.id).toLowerCase(), t]))
        for (const m of existing) {
          const key = String(m.id).toLowerCase()
          if (!map.has(key)) {
            map.set(key, {
              id: String(m.id),
              name: m.name || "Team Member",
              role: m.role || "Marketer",
              email: m.email || "",
              avatar:
                m.avatar ||
                `https://api.dicebear.com/7.x/notionists/svg?seed=${m.name || m.id}`,
            })
          }
        }
        return Array.from(map.values())
      })
    }
  }, [campaign, isOpen, numericComputedPrice])

  if (!isOpen || !campaign) return null

  const handleToggleMember = (mem: any) => {
    const memId = String(mem.id)
    setSelectedMemberIds((prev) => {
      if (prev.includes(memId)) {
        return prev.filter((id) => id !== memId)
      }
      if (memberShares[memId] === undefined) {
        setMemberShares((s) => ({ ...s, [memId]: 15 }))
      }
      if (memberPayoutTypes[memId] === undefined) {
        setMemberPayoutTypes((t) => ({ ...t, [memId]: "percentage" }))
      }
      if (memberAmounts[memId] === undefined) {
        const defaultAmt = Math.round((numericComputedPrice * 15) / 100) || 5000
        setMemberAmounts((a) => ({ ...a, [memId]: defaultAmt }))
      }
      return [...prev, memId]
    })
  }

  const handlePayoutTypeChange = (memId: string, type: "percentage" | "fixed") => {
    setMemberPayoutTypes((prev) => ({ ...prev, [memId]: type }))
    if (type === "fixed" && (!memberAmounts[memId] || memberAmounts[memId] === 0)) {
      const share = memberShares[memId] !== undefined ? memberShares[memId] : 15
      const computedAmt = Math.round((numericComputedPrice * share) / 100) || 5000
      setMemberAmounts((prev) => ({ ...prev, [memId]: computedAmt }))
    }
  }

  const handleAmountChange = (memId: string, amtVal: number) => {
    const clamped = isNaN(amtVal) ? 0 : Math.max(0, amtVal)
    setMemberAmounts((prev) => ({ ...prev, [memId]: clamped }))
    if (numericComputedPrice > 0) {
      const calcPct = Math.min(100, Math.round((clamped / numericComputedPrice) * 1000) / 10)
      setMemberShares((prev) => ({ ...prev, [memId]: calcPct }))
    }
  }

  const handleShareChange = (memId: string, shareVal: number) => {
    const clamped = isNaN(shareVal) ? 0 : Math.max(0, Math.min(100, shareVal))
    setMemberShares((prev) => ({ ...prev, [memId]: clamped }))
    if (numericComputedPrice > 0) {
      const calcAmt = Math.round((numericComputedPrice * clamped) / 100)
      setMemberAmounts((prev) => ({ ...prev, [memId]: calcAmt }))
    }
  }

  const totalAssignedSharePct = selectedMemberIds.reduce(
    (acc, mId) => acc + (memberShares[mId] !== undefined ? memberShares[mId] : 15),
    0,
  )

  const buildAssignedMembers = (): DigitalMarketingMember[] =>
    selectedMemberIds.map((mId) => {
      const found = teamMembers.find((t) => String(t.id).toLowerCase() === mId.toLowerCase())
      const pType = memberPayoutTypes[mId] || "percentage"
      const sharePct = memberShares[mId] !== undefined ? Number(memberShares[mId]) : 15
      const manualAmt =
        memberAmounts[mId] !== undefined
          ? Number(memberAmounts[mId])
          : Math.round((numericComputedPrice * sharePct) / 100)
      const finalPayoutAmt =
        pType === "fixed" ? manualAmt : Math.round((numericComputedPrice * sharePct) / 100)

      return {
        id: mId,
        name: found?.name || "Team Member",
        role: found?.role || "Marketer",
        avatar:
          found?.avatar ||
          `https://api.dicebear.com/7.x/notionists/svg?seed=${found?.name || mId}`,
        email: found?.email || "",
        payoutType: pType,
        payoutValue: pType === "fixed" ? manualAmt : sharePct,
        payoutAmount: finalPayoutAmt,
        sharePercentage:
          pType === "fixed" && numericComputedPrice > 0
            ? Number(((manualAmt / numericComputedPrice) * 100).toFixed(1))
            : sharePct,
      }
    })

  const handleSave = async () => {
    if (!title.trim()) {
      alert("Please enter a title.")
      return
    }
    setIsSubmitting(true)
    try {
      const updated = await executeWithFeedback(
        () =>
          updateDigitalMarketingCampaign(campaign.id, {
            title,
            client,
            page,
            description,
            startDate: startDate || campaign.startDate,
            deadline: deadline || campaign.deadline,
            status: status as DigitalMarketingCampaign["status"],
            progress: Math.min(100, Math.max(0, Number(progress) || 0)),
            labels: labels
              .split(",")
              .map((l) => l.trim())
              .filter(Boolean),
            members: buildAssignedMembers(),
          }),
        {
          loadingMsg: "Updating campaign...",
          successMsg: "Campaign updated.",
          errorMsg: "Failed to update campaign.",
        },
      )
      if (updated) {
        onCampaignUpdated(updated)
        onClose()
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="text-sm font-bold">Edit Digital Marketing Campaign</h2>
          <button type="button" onClick={onClose} className="text-zinc-400 hover:text-zinc-600">
            <X size={18} />
          </button>
        </div>
        <div className="p-5 space-y-3 text-xs max-h-[70vh] overflow-y-auto">
          <Field label="Title *">
            <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Client">
            <input className={inputCls} value={client} onChange={(e) => setClient(e.target.value)} />
          </Field>
          <Field label="Page">
            <input className={inputCls} value={page} onChange={(e) => setPage(e.target.value)} />
          </Field>
          <Field label="Description">
            <textarea
              className={inputCls}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start date">
              <input className={inputCls} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </Field>
            <Field label="Deadline">
              <input className={inputCls} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Status">
              <select className={inputCls} value={status} onChange={(e) => setStatus(e.target.value)}>
                {["Open", "In Progress", "Completed", "Hold", "Finished", "Cancelled", "Payment Pending", "active"].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ),
                )}
              </select>
            </Field>
            <Field label="Progress %">
              <input
                type="number"
                min={0}
                max={100}
                className={inputCls}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
              />
            </Field>
          </div>

          {/* Assign Team — mirrors AddDigitalMarketingModal / AddProjectModal */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-zinc-700 dark:text-zinc-300 font-bold">Assign Team</label>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                {selectedMemberIds.length} member{selectedMemberIds.length !== 1 ? "s" : ""} selected
              </span>
            </div>

            <div className="space-y-3 p-3.5 bg-zinc-50/80 dark:bg-zinc-800/60 rounded-2xl border border-zinc-200 dark:border-zinc-700">
              {selectedMemberIds.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[10.5px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                    <span>Configured Campaign Shares</span>
                    <span className="text-purple-600 dark:text-purple-400 font-extrabold text-[11px]">
                      Total: {totalAssignedSharePct}% (₹
                      {Math.round((numericComputedPrice * totalAssignedSharePct) / 100).toLocaleString("en-IN")})
                    </span>
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedMemberIds.map((mId) => {
                      const m =
                        teamMembers.find((t) => String(t.id).toLowerCase() === mId.toLowerCase()) || {
                          id: mId,
                          name: "Team Member",
                          role: "Marketer",
                          avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${mId}`,
                          email: "",
                        }
                      const shareVal = memberShares[mId] !== undefined ? memberShares[mId] : 15
                      const memberCalculatedAmt = Math.round((numericComputedPrice * shareVal) / 100)

                      return (
                        <div
                          key={mId}
                          className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-purple-200/80 dark:border-purple-800/60 shadow-2xs flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={m.avatar}
                              alt={m.name}
                              className="w-7 h-7 rounded-full object-cover border border-purple-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-zinc-900 dark:text-zinc-100 truncate text-xs">
                                {m.name}
                              </div>
                              <div className="text-[10px] text-zinc-400 truncate">{m.role}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="inline-flex rounded-lg p-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                              <button
                                type="button"
                                onClick={() => handlePayoutTypeChange(mId, "percentage")}
                                className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                                  (memberPayoutTypes[mId] || "percentage") === "percentage"
                                    ? "bg-purple-600 text-white shadow-xs"
                                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                                }`}
                                title="Set percentage of campaign"
                              >
                                %
                              </button>
                              <button
                                type="button"
                                onClick={() => handlePayoutTypeChange(mId, "fixed")}
                                className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                                  memberPayoutTypes[mId] === "fixed"
                                    ? "bg-purple-600 text-white shadow-xs"
                                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                                }`}
                                title="Type manual fixed amount in ₹"
                              >
                                ₹
                              </button>
                            </div>

                            {memberPayoutTypes[mId] === "fixed" ? (
                              <div className="flex items-center gap-1 bg-zinc-50 dark:bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700">
                                <span className="text-zinc-400 font-bold text-[11px]">₹</span>
                                <input
                                  type="number"
                                  min="0"
                                  placeholder="5000"
                                  value={memberAmounts[mId] !== undefined ? memberAmounts[mId] : ""}
                                  onChange={(e) => handleAmountChange(mId, Number(e.target.value))}
                                  className="w-16 bg-transparent text-purple-600 dark:text-purple-400 font-bold text-left focus:outline-none text-xs"
                                />
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 bg-zinc-50 dark:bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={shareVal}
                                  onChange={(e) => handleShareChange(mId, Number(e.target.value))}
                                  className="w-10 bg-transparent text-purple-600 dark:text-purple-400 font-black text-center focus:outline-none text-xs"
                                />
                                <span className="text-zinc-400 font-bold text-[10px]">%</span>
                              </div>
                            )}

                            <div className="px-2 py-1 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-200 font-black text-[11px] border border-purple-200 dark:border-purple-800 whitespace-nowrap">
                              {memberPayoutTypes[mId] === "fixed" ? (
                                <span>
                                  ≈{" "}
                                  {numericComputedPrice > 0
                                    ? (((memberAmounts[mId] || 0) / numericComputedPrice) * 100).toFixed(1)
                                    : 0}
                                  %
                                </span>
                              ) : (
                                <span>₹{memberCalculatedAmt.toLocaleString("en-IN")}</span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleMember(m)}
                              className="p-1 rounded-md text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                              title="Remove member"
                            >
                              <X size={13} />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search team members by name, role, email..."
                  value={memberSearchQuery}
                  onChange={(e) => setMemberSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="max-h-36 overflow-y-auto space-y-1 divide-y divide-zinc-100 dark:divide-zinc-800/60 bg-white dark:bg-zinc-900/60 rounded-xl p-1.5 border border-zinc-200/80 dark:border-zinc-700/60">
                {teamMembers.length === 0 ? (
                  <div className="py-4 text-center text-[11px] text-zinc-400">Loading team members...</div>
                ) : (
                  teamMembers
                    .filter((m) => {
                      if (!memberSearchQuery.trim()) return true
                      const q = memberSearchQuery.toLowerCase().trim()
                      return (
                        m.name.toLowerCase().includes(q) ||
                        m.role.toLowerCase().includes(q) ||
                        m.email.toLowerCase().includes(q)
                      )
                    })
                    .map((m) => {
                      const isSelected = selectedMemberIds.includes(String(m.id))
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleToggleMember(m)}
                          className={`w-full flex items-center justify-between p-1.5 rounded-lg text-left transition-colors cursor-pointer text-xs ${
                            isSelected
                              ? "bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-200 font-semibold"
                              : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={m.avatar}
                              alt={m.name}
                              className="w-6 h-6 rounded-full object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-medium leading-none truncate">{m.name}</div>
                              <div className="text-[10px] text-zinc-400 mt-0.5 truncate">
                                {m.role} {m.email ? `• ${m.email}` : ""}
                              </div>
                            </div>
                          </div>
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] shrink-0 ml-2 ${
                              isSelected
                                ? "bg-purple-600 border-purple-600 text-white"
                                : "border-zinc-300 dark:border-zinc-600"
                            }`}
                          >
                            {isSelected && "✓"}
                          </div>
                        </button>
                      )
                    })
                )}
              </div>
            </div>
          </div>

          <Field label="Labels">
            <input
              className={inputCls}
              value={labels}
              onChange={(e) => setLabels(e.target.value)}
              placeholder="comma separated"
            />
          </Field>
        </div>
        <div className="flex justify-end gap-2 px-5 py-3 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
          <button type="button" onClick={onClose} className="px-3 py-1.5 text-xs font-medium border rounded-lg">
            Close
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSave}
            className="inline-flex items-center gap-1 px-4 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-lg"
          >
            <Check size={14} />
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

const inputCls =
  "w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-zinc-500 font-medium">{label}</label>
      {children}
    </div>
  )
}
