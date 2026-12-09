"use client"

import * as React from "react"
import { useAuthStore, isMatchingCompany } from "@/store/useAuthStore"
import { usePermissionStore } from "@/store/usePermissionStore"
import { PermissionService } from "@/services/permissionService"

export const COMPANY_MODULES_UPDATED_EVENT = "saampark_company_modules_updated"
export const ENTITY_MODULES_UPDATED_EVENT = "saampark_entity_modules_updated"

function enabledNamesFromRows(rows: any[]): string[] {
  return rows
    .filter((r: any) => Number(r.enabled) === 1 || r.enabled === true)
    .map((r: any) => String(r.name || "").trim())
    .filter(Boolean)
}

/**
 * Loads SQL company / branch / sub-branch modules into permission store
 * so sidebar / guards can hide disabled modules.
 */
export function useSyncCompanyModules() {
  const { activeCompanyId, activeBranchId, activeSubBranchId, companies } =
    useAuthStore()
  const setCompanyEnabledModules = usePermissionStore((s) => s.setCompanyEnabledModules)
  const setBranchEnabledModules = usePermissionStore((s) => s.setBranchEnabledModules)
  const setSubBranchEnabledModules = usePermissionStore(
    (s) => s.setSubBranchEnabledModules,
  )

  const syncCompany = React.useCallback(
    async (companyKey: string) => {
      const key = String(companyKey || "").trim()
      if (!key || key === "all" || key === "group" || key === "saampark-group") return

      const company = companies.find((c) => isMatchingCompany(c, key)) || null
      const tryKeys = [company?.id, (company as any)?.slug, key]
        .map((k) => (k == null ? "" : String(k).trim()))
        .filter(Boolean)
      const unique = Array.from(new Set(tryKeys))

      let enabled: string[] | null = null
      for (const k of unique) {
        try {
          const rows = await PermissionService.getCompanyModules(k)
          if (Array.isArray(rows) && rows.length > 0) {
            enabled = enabledNamesFromRows(rows)
            break
          }
        } catch {
          /* try next */
        }
      }
      if (!enabled) return
      for (const k of unique) setCompanyEnabledModules(k, enabled)
    },
    [companies, setCompanyEnabledModules],
  )

  const syncBranch = React.useCallback(
    async (branchKey: string) => {
      const key = String(branchKey || "").trim()
      if (!key || key === "all") return
      try {
        const rows = await PermissionService.getBranchModules(key)
        if (Array.isArray(rows) && rows.length > 0) {
          setBranchEnabledModules(key, enabledNamesFromRows(rows))
        }
      } catch {
        /* ignore */
      }
    },
    [setBranchEnabledModules],
  )

  const syncSubBranch = React.useCallback(
    async (subKey: string) => {
      const key = String(subKey || "").trim()
      if (!key || key === "all") return
      try {
        const rows = await PermissionService.getSubBranchModules(key)
        if (Array.isArray(rows) && rows.length > 0) {
          setSubBranchEnabledModules(key, enabledNamesFromRows(rows))
        }
      } catch {
        /* ignore */
      }
    },
    [setSubBranchEnabledModules],
  )

  React.useEffect(() => {
    if (activeCompanyId) void syncCompany(String(activeCompanyId))
  }, [activeCompanyId, syncCompany])

  React.useEffect(() => {
    if (activeBranchId) void syncBranch(String(activeBranchId))
  }, [activeBranchId, syncBranch])

  React.useEffect(() => {
    if (activeSubBranchId) void syncSubBranch(String(activeSubBranchId))
  }, [activeSubBranchId, syncSubBranch])

  React.useEffect(() => {
    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent)?.detail || {}
      if (detail.kind === "branch" && detail.id) void syncBranch(String(detail.id))
      else if (detail.kind === "subbranch" && detail.id)
        void syncSubBranch(String(detail.id))
      else if (detail.kind === "company" && detail.id)
        void syncCompany(String(detail.id))
      else {
        if (activeCompanyId) void syncCompany(String(activeCompanyId))
        if (activeBranchId) void syncBranch(String(activeBranchId))
        if (activeSubBranchId) void syncSubBranch(String(activeSubBranchId))
      }
    }
    window.addEventListener(COMPANY_MODULES_UPDATED_EVENT, onUpdated)
    window.addEventListener(ENTITY_MODULES_UPDATED_EVENT, onUpdated)
    window.addEventListener("saampark_company_updated", onUpdated)
    return () => {
      window.removeEventListener(COMPANY_MODULES_UPDATED_EVENT, onUpdated)
      window.removeEventListener(ENTITY_MODULES_UPDATED_EVENT, onUpdated)
      window.removeEventListener("saampark_company_updated", onUpdated)
    }
  }, [
    activeCompanyId,
    activeBranchId,
    activeSubBranchId,
    syncCompany,
    syncBranch,
    syncSubBranch,
  ])
}
