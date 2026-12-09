"use client"

import * as React from "react"
import { useQuery } from "@tanstack/react-query"
import { PermissionService, type AccessModule } from "@/services/permissionService"
import { CONFIGURABLE_MODULES, ALL_APP_MODULES } from "@/store/usePermissionStore"

export const ACCESS_MODULES_QUERY_KEY = ["access", "modules"] as const

/**
 * Loads module catalog from SQL (`/access/modules`).
 * Falls back to hard-coded CONFIGURABLE_MODULES if API empty/fails.
 * Returns stable moduleNames so consumers don't re-fetch in a loop.
 */
export function useAccessModules(includeDashboard = false) {
  const query = useQuery({
    queryKey: [...ACCESS_MODULES_QUERY_KEY, includeDashboard ? "all" : "configurable"],
    queryFn: () => PermissionService.getModules(),
    staleTime: 5 * 60 * 1000,
  })

  const modules: AccessModule[] = React.useMemo(() => {
    const rows = query.data || []
    if (rows.length > 0) {
      return includeDashboard
        ? rows
        : rows.filter((m) => String(m.name).toLowerCase() !== "dashboard")
    }
    const fallbackNames = includeDashboard
      ? ([...ALL_APP_MODULES] as string[])
      : ([...CONFIGURABLE_MODULES] as string[])
    return fallbackNames.map((name, i) => ({
      id: i + 1,
      code: name.toLowerCase().replace(/\s+/g, "_"),
      name,
      is_active: 1,
      sort_order: (i + 1) * 10,
    }))
  }, [query.data, includeDashboard])

  const moduleNames = React.useMemo(
    () => modules.map((m) => m.name),
    [modules]
  )

  const modulesKey = React.useMemo(() => moduleNames.join("|"), [moduleNames])

  return {
    ...query,
    modules,
    moduleNames,
    modulesKey,
    source: (query.data && query.data.length > 0 ? "sql" : "fallback") as
      | "sql"
      | "fallback",
  }
}
