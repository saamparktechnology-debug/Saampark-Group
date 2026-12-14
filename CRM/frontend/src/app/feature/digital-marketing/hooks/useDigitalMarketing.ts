import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { QUERY_RESTRICTIONS } from "@/lib/queryOptions"
import {
  deleteDigitalMarketingCampaign,
  getDigitalMarketingCampaigns,
} from "../service/digitalMarketingService"
import type { DigitalMarketingCampaign } from "../types"

export const digitalMarketingQueryKey = (companyId: string) =>
  ["digital-marketing", companyId] as const

export function useDigitalMarketingQuery(companyId: string, enabled = true) {
  return useQuery({
    queryKey: digitalMarketingQueryKey(companyId),
    queryFn: () => getDigitalMarketingCampaigns(companyId),
    enabled: enabled && Boolean(companyId),
    ...QUERY_RESTRICTIONS,
  })
}

export function useDeleteDigitalMarketingMutation(companyId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteDigitalMarketingCampaign(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<DigitalMarketingCampaign[]>(
        digitalMarketingQueryKey(companyId),
        (prev = []) => prev.filter((p) => p.id !== id),
      )
    },
  })
}
