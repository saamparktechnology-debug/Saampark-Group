"use client"

import { EntityModulesPage } from "@/features/entity-modules/EntityModulesPage"

export default function SubBranchModulesPage() {
  return (
    <EntityModulesPage
      kind="subbranch"
      title="Sub-Branch Modules"
      description="Enable or disable modules for a specific sub-branch. Company and branch rules apply first."
    />
  )
}
