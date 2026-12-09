"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Building2,
  Check,
  Layers,
  Loader2,
  Save,
  ShieldCheck,
} from "lucide-react"
import { useAuthStore, isMatchingCompany } from "@/store/useAuthStore"
import { PermissionService } from "@/services/permissionService"
import { useAccessModules } from "@/features/permissions/hooks/useAccessModules"
import { executeWithFeedback } from "@/store/useActionFeedbackStore"
import { usePermissionStore } from "@/store/usePermissionStore"
import { COMPANY_MODULES_UPDATED_EVENT } from "@/features/company-modules/hooks/useSyncCompanyModules"
import { Button } from "@/components/ui/Button"

export default function CompanyModulesMain() {
  const { user, companies, activeCompanyId, fetchCompanies } = useAuthStore()
  const setCompanyEnabledModules = usePermissionStore((s) => s.setCompanyEnabledModules)
  const isSuperAdmin = user?.role === "Super Admin"
  const { moduleNames, isLoading: catalogLoading } = useAccessModules(false)

  const [selectedCompanyKey, setSelectedCompanyKey] = React.useState<string>("")
  const [enabled, setEnabled] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)
  const [saving, setSaving] = React.useState(false)

  React.useEffect(() => {
    fetchCompanies().catch(() => {})
  }, [fetchCompanies])

  const visibleCompanies = React.useMemo(() => {
    const list = companies || []
    if (isSuperAdmin) return list
    const allowed = new Set(
      [
        ...(user?.companyIds || []),
        user?.companyId,
      ]
        .filter(Boolean)
        .map((id) => String(id).toLowerCase().trim()),
    )
    if (allowed.size === 0) return list
    return list.filter((c) => {
      const keys = [c.id, (c as any).slug, c.name]
        .filter(Boolean)
        .map((k) => String(k).toLowerCase().trim())
      return keys.some((k) => allowed.has(k))
    })
  }, [companies, isSuperAdmin, user])

  // Prefill from topbar active company
  React.useEffect(() => {
    if (selectedCompanyKey) return
    if (!visibleCompanies.length) return
    const active =
      visibleCompanies.find((c) => isMatchingCompany(c, activeCompanyId || "")) ||
      visibleCompanies[0]
    const key = String((active as any)?.id ?? active?.slug ?? "")
    if (key) setSelectedCompanyKey(key)
  }, [visibleCompanies, activeCompanyId, selectedCompanyKey])

  const selectedCompany = React.useMemo(
    () =>
      visibleCompanies.find(
        (c) =>
          String(c.id) === selectedCompanyKey ||
          String((c as any).slug || "") === selectedCompanyKey,
      ) || null,
    [visibleCompanies, selectedCompanyKey],
  )

  const loadModules = React.useCallback(async (company: typeof selectedCompany) => {
    if (!company) {
      setEnabled([])
      return
    }
    setLoading(true)
    try {
      const keys = [company.id, (company as any).slug]
        .map((k) => (k == null ? "" : String(k).trim()))
        .filter(Boolean)
      const unique = Array.from(new Set(keys))
      let names: string[] = []
      for (const key of unique) {
        const rows = await PermissionService.getCompanyModules(key)
        if (Array.isArray(rows) && rows.length > 0) {
          names = rows
            .filter((r: any) => Number(r.enabled) === 1 || r.enabled === true)
            .map((r: any) => String(r.name || "").trim())
            .filter(Boolean)
          break
        }
      }
      // If no rows yet, default all on
      setEnabled(names.length ? names : [...moduleNames])
    } catch (e) {
      console.warn("load company modules", e)
      setEnabled([...moduleNames])
    } finally {
      setLoading(false)
    }
  }, [moduleNames])

  React.useEffect(() => {
    if (!selectedCompany) return
    void loadModules(selectedCompany)
  }, [selectedCompany, loadModules])

  const enabledSet = React.useMemo(() => new Set(enabled), [enabled])

  const toggle = (name: string) => {
    setEnabled((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    )
  }

  const handleSave = async () => {
    if (!selectedCompany) return
    setSaving(true)
    try {
      await executeWithFeedback(
        async () => {
          const keys = [selectedCompany.id, (selectedCompany as any).slug]
            .map((k) => (k == null ? "" : String(k).trim()))
            .filter(Boolean)
          const unique = Array.from(new Set(keys))
          for (const key of unique) {
            await PermissionService.saveCompanyModules(key, enabled)
            setCompanyEnabledModules(key, enabled)
          }
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent(COMPANY_MODULES_UPDATED_EVENT, {
                detail: {
                  companyId: selectedCompany.id,
                  slug: (selectedCompany as any).slug,
                  enabled,
                },
              }),
            )
          }
        },
        {
          actionType: "update",
          successTitle: "Company Modules Saved",
          successMsg: `Modules updated for ${selectedCompany.name}.`,
        },
      )
    } finally {
      setSaving(false)
    }
  }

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
            <span>Company Modules</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Enable or disable app modules per company. Role/user permissions still apply on top.
          </p>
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
              Select Company
            </label>
            <div className="relative">
              <Building2
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <select
                value={selectedCompanyKey}
                onChange={(e) => setSelectedCompanyKey(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {visibleCompanies.length === 0 && (
                  <option value="">No companies</option>
                )}
                {visibleCompanies.map((c) => (
                  <option key={String(c.id)} value={String(c.id)}>
                    {c.name}
                    {(c as any).slug ? ` (${(c as any).slug})` : ""}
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
              disabled={saving || loading || !selectedCompany}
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
            <span className="text-xs">Loading company modules…</span>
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
