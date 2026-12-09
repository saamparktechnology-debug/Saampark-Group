"use client"

import { EntityModulesPage } from "@/features/entity-modules/EntityModulesPage"

export default function BranchModulesPage() {
  return (
    <EntityModulesPage
      kind="branch"
      title="Branch Modules"
      description="Enable or disable modules for a specific branch. Company modules still apply first; then branch."
    />
  )
}
