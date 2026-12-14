"use client"

import * as React from "react"
import { useAuthStore, isMatchingCompany } from "@/store/useAuthStore"

/**
 * Gates CRM list fetches until auth persist has rehydrated and (when a
 * specific company is selected) the companies catalog has loaded — so the
 * first request never fires with the Tech default while selection is still
 * resolving.
 */
export function useCrmCompanyScope() {
  const user = useAuthStore((s) => s.user)
  const activeCompanyId = useAuthStore((s) => s.activeCompanyId)
  const companies = useAuthStore((s) => s.companies)
  const fetchCompanies = useAuthStore((s) => s.fetchCompanies)

  const [authHydrated, setAuthHydrated] = React.useState(() => {
    try {
      return Boolean((useAuthStore as any).persist?.hasHydrated?.())
    } catch {
      return false
    }
  })

  React.useEffect(() => {
    const persistApi = (useAuthStore as any).persist
    if (!persistApi) {
      setAuthHydrated(true)
      return
    }
    if (persistApi.hasHydrated?.()) {
      setAuthHydrated(true)
      return
    }
    const unsub = persistApi.onFinishHydration?.(() => setAuthHydrated(true))
    return typeof unsub === "function" ? unsub : undefined
  }, [])

  React.useEffect(() => {
    if (!authHydrated) return
    fetchCompanies().catch(() => {})
  }, [authHydrated, fetchCompanies])

  const selection = String(activeCompanyId || "")
    .toLowerCase()
    .trim()
  const isGroupAll =
    !selection ||
    selection === "all" ||
    selection === "all_companies" ||
    selection === "group" ||
    selection === "saampark-group"

  const companiesReady =
    authHydrated &&
    (isGroupAll || (Array.isArray(companies) && companies.length > 0))

  const resolvedCompany = React.useMemo(() => {
    if (!companiesReady || isGroupAll) return null
    const raw = String(activeCompanyId || "").trim()
    if (!raw) return null
    return (
      (companies || []).find(
        (c) =>
          isMatchingCompany(c, raw) ||
          String((c as any).numeric_id ?? "") === raw ||
          String(c.id) === raw ||
          String(c.slug || "") === raw,
      ) || null
    )
  }, [companiesReady, isGroupAll, activeCompanyId, companies])

  const targetComp = React.useMemo(() => {
    if (!companiesReady) return ""
    if (isGroupAll) return "all"

    const raw = String(activeCompanyId || "").trim()
    if (resolvedCompany) {
      // Prefer numeric DB id when present (e.g. 4); API resolves it to slug.
      const numeric = (resolvedCompany as any).numeric_id
      if (
        numeric != null &&
        String(numeric).trim() !== "" &&
        !Number.isNaN(Number(numeric))
      ) {
        return String(numeric)
      }
      return String(resolvedCompany.slug || resolvedCompany.id || raw)
    }

    // Catalog loaded but no match — still use the navbar selection, never "tech".
    return raw
  }, [companiesReady, isGroupAll, activeCompanyId, resolvedCompany])

  /** Display name for navbar company (hook itself only resolved id before). */
  const companyName = React.useMemo(() => {
    if (!companiesReady) return ""
    if (isGroupAll) return "All Companies"
    const fromMatch =
      resolvedCompany?.name ||
      (resolvedCompany as any)?.brand_name ||
      (resolvedCompany as any)?.division_name ||
      ""
    if (String(fromMatch).trim()) return String(fromMatch).trim()
    return ""
  }, [companiesReady, isGroupAll, resolvedCompany])

  return {
    targetComp,
    companyName,
    resolvedCompany,
    companiesReady,
    authHydrated,
    user,
    activeCompanyId,
    companies,
  }
}
