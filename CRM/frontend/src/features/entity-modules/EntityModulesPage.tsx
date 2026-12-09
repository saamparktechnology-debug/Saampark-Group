"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Building2,
  Check,
  GitBranch,
  Layers,
  Loader2,
  MapPin,
  Save,
  ShieldCheck,
} from "lucide-react"
import { useAuthStore, isMatchingCompany } from "@/store/useAuthStore"
import { PermissionService } from "@/services/permissionService"
import { useAccessModules } from "@/features/permissions/hooks/useAccessModules"
import { executeWithFeedback } from "@/store/useActionFeedbackStore"
import { usePermissionStore } from "@/store/usePermissionStore"
import { Button } from "@/components/ui/Button"

export type EntityModulesKind = "company" | "branch" | "subbranch"

type Props = {
  kind: EntityModulesKind
  title: string
  description: string
}

export function EntityModulesPage({ kind, title, description }: Props) {
  const {
    user,
    companies,
    branches,
    subBranches,
    activeCompanyId,
    activeBranchId,
    activeSubBranchId,
    fetchCompanies,
    fetchBranches,
    fetchSubBranches,
  } = useAuthStore()
  const setCompanyEnabledModules = usePermissionStore((s) => s.setCompanyEnabledModules)
  const setBranchEnabledModules = usePermissionStore((s) => s.setBranchEnabledModules)
  const setSubBranchEnabledModules = usePermissionStore((s) => s.setSubBranchEnabledModules)

  const isSuperAdmin = user?.role === "Super Admin"
  const { moduleNames, isLoading: catalogLoading } = useAccessModules(false)

  const [selectedKey, setSelectedKey] = React.useState("")
  const [enabled, setEnabled] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)
  const [saving, setSaving] = React.useState(false)

  React.useEffect(() => {
    fetchCompanies(true).catch(() => {})
    fetchBranches(true).catch(() => {})
    fetchSubBranches(true).catch(() => {})
  }, [fetchCompanies, fetchBranches, fetchSubBranches])

  const visibleCompanies = React.useMemo(() => {
    const list = companies || []
    if (isSuperAdmin) return list
    const allowed = new Set(
      [...(user?.companyIds || []), user?.companyId]
        .filter(Boolean)
        .map((id) => String(id).toLowerCase().trim()),
    )
    if (!allowed.size) return list
    return list.filter((c) =>
      [c.id, (c as any).slug, c.name]
        .filter(Boolean)
        .map((k) => String(k).toLowerCase().trim())
        .some((k) => allowed.has(k)),
    )
  }, [companies, isSuperAdmin, user])

  const visibleBranches = React.useMemo(() => {
    let list = branches || []
    if (activeCompanyId && activeCompanyId !== "all") {
      const company = companies.find((c) => isMatchingCompany(c, activeCompanyId))
      list = list.filter((b) => {
        const bComp = b.companyId || (b as any).company_id
        return (
          isMatchingCompany(company || ({ id: activeCompanyId } as any), bComp) ||
          String(bComp || "").toLowerCase() === String(activeCompanyId).toLowerCase()
        )
      })
    }
    return list
  }, [branches, activeCompanyId, companies])

  const visibleSubBranches = React.useMemo(() => {
    let list = subBranches || []
    if (activeBranchId && activeBranchId !== "all") {
      list = list.filter((sb) => {
        const parent =
          (sb as any).parentBranchId ||
          (sb as any).branchId ||
          (sb as any).branch_id ||
          ""
        return (
          String(parent) === String(activeBranchId) ||
          String(parent).toLowerCase() === String(activeBranchId).toLowerCase()
        )
      })
    } else if (activeCompanyId && activeCompanyId !== "all") {
      const branchIds = new Set(visibleBranches.map((b) => String(b.id).toLowerCase()))
      list = list.filter((sb) => {
        const parent = String(
          (sb as any).parentBranchId ||
            (sb as any).branchId ||
            (sb as any).branch_id ||
            "",
        ).toLowerCase()
        const cId = String(sb.companyId || (sb as any).company_id || "").toLowerCase()
        return (
          branchIds.has(parent) ||
          cId === String(activeCompanyId).toLowerCase()
        )
      })
    }
    return list
  }, [subBranches, activeBranchId, activeCompanyId, visibleBranches])

  const options = React.useMemo(() => {
    if (kind === "company") {
      return visibleCompanies.map((c) => ({
        key: String(c.id),
        label: `${c.name}${(c as any).slug ? ` (${(c as any).slug})` : ""}`,
        altKeys: [String(c.id), String((c as any).slug || "")].filter(Boolean),
      }))
    }
    if (kind === "branch") {
      return visibleBranches.map((b) => ({
        key: String(b.id),
        label: b.name,
        altKeys: [String(b.id)].filter(Boolean),
      }))
    }
    return visibleSubBranches.map((sb) => ({
      key: String(sb.id),
      label: sb.name,
      altKeys: [String(sb.id), String((sb as any).numeric_id || "")].filter(Boolean),
    }))
  }, [kind, visibleCompanies, visibleBranches, visibleSubBranches])

  React.useEffect(() => {
    if (selectedKey) return
    if (!options.length) return
    const preferred =
      kind === "company"
        ? activeCompanyId
        : kind === "branch"
          ? activeBranchId
          : activeSubBranchId
    const match =
      options.find((o) => o.altKeys.includes(String(preferred || ""))) || options[0]
    setSelectedKey(match.key)
  }, [options, selectedKey, kind, activeCompanyId, activeBranchId, activeSubBranchId])

  const selected = options.find((o) => o.key === selectedKey) || null

  const loadModules = React.useCallback(async () => {
    if (!selected) {
      setEnabled([])
      return
    }
    setLoading(true)
    try {
      let names: string[] = []
      for (const key of selected.altKeys) {
        const rows =
          kind === "company"
            ? await PermissionService.getCompanyModules(key)
            : kind === "branch"
              ? await PermissionService.getBranchModules(key)
              : await PermissionService.getSubBranchModules(key)
        if (Array.isArray(rows) && rows.length > 0) {
          names = rows
            .filter((r: any) => Number(r.enabled) === 1 || r.enabled === true)
            .map((r: any) => String(r.name || "").trim())
            .filter(Boolean)
          break
        }
      }
      setEnabled(names.length ? names : [...moduleNames])
    } catch (e) {
      console.warn("load entity modules", e)
      setEnabled([...moduleNames])
    } finally {
      setLoading(false)
    }
  }, [selected, kind, moduleNames])

  React.useEffect(() => {
    void loadModules()
  }, [loadModules])

  const enabledSet = React.useMemo(() => new Set(enabled), [enabled])

  const toggle = (name: string) => {
    setEnabled((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    )
  }

  const handleSave = async () => {
    if (!selected) return
    setSaving(true)
    try {
      await executeWithFeedback(
        async () => {
          for (const key of selected.altKeys) {
            if (kind === "company") {
              await PermissionService.saveCompanyModules(key, enabled)
              setCompanyEnabledModules(key, enabled)
            } else if (kind === "branch") {
              await PermissionService.saveBranchModules(key, enabled)
              setBranchEnabledModules(key, enabled)
            } else {
              await PermissionService.saveSubBranchModules(key, enabled)
              setSubBranchEnabledModules(key, enabled)
            }
          }
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("saampark_entity_modules_updated", {
                detail: { kind, id: selected.key, enabled },
              }),
            )
            if (kind === "company") {
              window.dispatchEvent(
                new CustomEvent("saampark_company_modules_updated", {
                  detail: { companyId: selected.key, enabled },
                }),
              )
            }
            window.dispatchEvent(new CustomEvent("saampark_entity_permissions_updated"))
          }
        },
        {
          actionType: "update",
          successTitle: `${title} Saved`,
          successMsg: `Modules updated for ${selected.label}.`,
        },
      )
    } finally {
      setSaving(false)
    }
  }

  const Icon = kind === "company" ? Building2 : kind === "branch" ? GitBranch : MapPin

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6 max-w-[1100px] mx-auto p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2.5">
            <Layers className="text-indigo-600 dark:text-indigo-400" size={24} />
            <span>{title}</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-1">{description}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-xs font-bold text-zinc-700 dark:text-zinc-200">
          <ShieldCheck size={14} className="text-emerald-500" />
          {enabled.length} / {moduleNames.length} enabled
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1 space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Select {kind === "company" ? "Company" : kind === "branch" ? "Branch" : "Sub-Branch"}
            </label>
            <div className="relative">
              <Icon
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <select
                value={selectedKey}
                onChange={(e) => setSelectedKey(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {options.length === 0 && <option value="">None available</option>}
                {options.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEnabled([...moduleNames])}
              disabled={loading || !moduleNames.length}
            >
              Enable All
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEnabled([])}
              disabled={loading}
            >
              Clear All
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => void handleSave()}
              disabled={saving || loading || !selected}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" />
              ) : (
                <Save className="h-3.5 w-3.5 mr-1" />
              )}
              Save Modules
            </Button>
          </div>
        </div>

        {loading || catalogLoading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-zinc-400">
            <Loader2 size={24} className="animate-spin text-indigo-600" />
            <span className="text-xs">Loading modules…</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {moduleNames.map((name) => {
              const on = enabledSet.has(name)
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggle(name)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all ${
                    on
                      ? "border-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/40 dark:border-indigo-800"
                      : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      on
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700"
                    }`}
                  >
                    {on && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                    {name}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}
