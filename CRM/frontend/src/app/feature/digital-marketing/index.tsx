"use client"

import * as React from "react"
import { motion } from "framer-motion"
import type { DigitalMarketingCampaign } from "./types"
import {
  useDeleteDigitalMarketingMutation,
  useDigitalMarketingQuery,
  digitalMarketingQueryKey,
} from "./hooks/useDigitalMarketing"
import { useQueryClient } from "@tanstack/react-query"
import { DigitalMarketingList } from "./components/DigitalMarketingList"
import { AddDigitalMarketingModal } from "./components/AddDigitalMarketingModal"
import { EditDigitalMarketingModal } from "./components/EditDigitalMarketingModal"
import { DigitalMarketingDetailView } from "./components/DigitalMarketingDetailView"
import { useAuthStore } from "@/store/useAuthStore"
import { useCrmCompanyScope } from "@/hooks/useCrmCompanyScope"
import { ThreeDotLoader } from "@/components/ui/ThreeDotLoader"
import { executeWithFeedback } from "@/store/useActionFeedbackStore"
import { normalizeCompanyId } from "../leads/service/leadService"

export default function DigitalMarketingMain() {
  const { user, activeCompanyId, activeBranchId, activeSubBranchId } = useAuthStore()
  const { targetComp: resolvedCompany, companiesReady } = useCrmCompanyScope()

  const roleLower = (user?.role || "").toLowerCase().trim()
  const isSuperAdmin =
    roleLower.includes("super") || roleLower === "super admin" || roleLower === "superadmin"
  const isAdmin =
    !isSuperAdmin &&
    (roleLower.includes("admin") ||
      roleLower.includes("owner") ||
      roleLower.includes("manager") ||
      roleLower.includes("management") ||
      roleLower === "admin")
  const isClient = roleLower.includes("client")
  const isTeam = !isSuperAdmin && !isAdmin && !isClient

  const targetComp =
    isClient || isTeam
      ? "all"
      : !isSuperAdmin && isAdmin
        ? user?.companyId || resolvedCompany || activeCompanyId || "tech"
        : resolvedCompany || "all"

  const queryClient = useQueryClient()
  const { data: campaigns = [], isLoading } = useDigitalMarketingQuery(
    targetComp,
    companiesReady && Boolean(targetComp),
  )
  const deleteMutation = useDeleteDigitalMarketingMutation(targetComp)

  const [viewMode, setViewMode] = React.useState<"table" | "detail">("table")
  const [selectedCampaign, setSelectedCampaign] =
    React.useState<DigitalMarketingCampaign | null>(null)
  const [initialDetailTab, setInitialDetailTab] = React.useState("Overview")
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false)
  const [editingCampaign, setEditingCampaign] =
    React.useState<DigitalMarketingCampaign | null>(null)

  const visibleCampaigns = React.useMemo(() => {
    let list = Array.isArray(campaigns) ? [...campaigns] : []
    const branch = activeBranchId && activeBranchId !== "all" ? String(activeBranchId) : ""
    const sub = activeSubBranchId && activeSubBranchId !== "all" ? String(activeSubBranchId) : ""
    if (branch) {
      list = list.filter((c) => !c.branchId || String(c.branchId) === branch)
    }
    if (sub) {
      list = list.filter((c) => !c.subBranchId || String(c.subBranchId) === sub)
    }
    if (targetComp && targetComp !== "all") {
      const canon = normalizeCompanyId(String(targetComp))
      list = list.filter((c) => normalizeCompanyId(String(c.companyId || "")) === canon)
    }
    return list
  }, [campaigns, activeBranchId, activeSubBranchId, targetComp])

  const handleCampaignAdded = (created: DigitalMarketingCampaign) => {
    queryClient.setQueryData<DigitalMarketingCampaign[]>(
      digitalMarketingQueryKey(targetComp),
      (prev = []) => [created, ...prev.filter((p) => p.id !== created.id)],
    )
    setSelectedCampaign(created)
  }

  const handleCampaignUpdated = (updated: DigitalMarketingCampaign) => {
    queryClient.setQueryData<DigitalMarketingCampaign[]>(
      digitalMarketingQueryKey(targetComp),
      (prev = []) => prev.map((p) => (p.id === updated.id ? updated : p)),
    )
    setSelectedCampaign(updated)
  }

  const handleDelete = async (id: string) => {
    await executeWithFeedback(() => deleteMutation.mutateAsync(id), {
      loadingMsg: "Deleting campaign...",
      successMsg: "Campaign deleted.",
      errorMsg: "Failed to delete campaign.",
    })
    if (selectedCampaign?.id === id) {
      setSelectedCampaign(null)
      setViewMode("table")
    }
  }

  const handleSelectDetail = (c: DigitalMarketingCampaign, tab = "Overview") => {
    setSelectedCampaign(c)
    setInitialDetailTab(tab)
    setViewMode("detail")
  }

  if (!companiesReady || isLoading) {
    return <ThreeDotLoader text="Loading digital marketing..." fullScreen={false} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {viewMode === "table" ? (
        <DigitalMarketingList
          campaigns={visibleCampaigns}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onOpenEditModal={(c) => {
            setEditingCampaign(c)
            setIsEditModalOpen(true)
          }}
          onDeleteCampaign={handleDelete}
          onSelectCampaignDetail={handleSelectDetail}
          onCampaignUpdated={handleCampaignUpdated}
        />
      ) : (
        selectedCampaign && (
          <DigitalMarketingDetailView
            campaigns={visibleCampaigns}
            selectedCampaign={selectedCampaign}
            initialTab={initialDetailTab}
            onSelectCampaign={setSelectedCampaign}
            onBackToTable={() => setViewMode("table")}
            onOpenEditModal={(c) => {
              setEditingCampaign(c)
              setIsEditModalOpen(true)
            }}
          />
        )
      )}

      <AddDigitalMarketingModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onCampaignAdded={handleCampaignAdded}
      />

      <EditDigitalMarketingModal
        isOpen={isEditModalOpen}
        campaign={editingCampaign}
        onClose={() => {
          setIsEditModalOpen(false)
          setEditingCampaign(null)
        }}
        onCampaignUpdated={handleCampaignUpdated}
      />
    </motion.div>
  )
}
