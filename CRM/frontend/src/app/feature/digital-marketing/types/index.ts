export type DigitalMarketingStatus =
  | "Unassigned"
  | "Payment Pending"
  | "Open"
  | "In Progress"
  | "Completed"
  | "Hold"
  | "Finished"
  | "Cancelled"
  | "Under Review"

export interface DigitalMarketingMember {
  id: string
  name: string
  role: string
  avatar?: string
  email?: string
  sharePercentage?: number
  payoutType?: "percentage" | "fixed"
  payoutValue?: number
  payoutAmount?: number
}

export interface DigitalMarketingMilestone {
  id: string
  title: string
  stage?: string
  status: "Completed" | "In Progress" | "Pending" | "Hold"
  notes?: string
  updatedBy?: string
  updatedAt?: string
  date?: string
}

export interface DigitalMarketingCampaign {
  id: string
  title: string
  client: string
  clientName?: string
  clientId?: string
  page?: string
  price: string
  startDate: string
  deadline: string
  progress: number
  status: DigitalMarketingStatus
  labels: string[]
  description?: string
  baseAmount?: number
  setupCharge?: number
  discount?: number
  gstRate?: number
  gstAmount?: number
  totalAmount?: number
  finalPrice?: number
  paymentStatus?: string
  members: DigitalMarketingMember[]
  milestones?: DigitalMarketingMilestone[]
  companyId?: string
  branchId?: string
  branchName?: string
  branchCode?: string
  subBranchId?: string
  subBranchName?: string
  createdBy?: string
  createdById?: string
  createdByEmail?: string
  billedBy?: string
  totalHours?: number
  taskBreakdown?: { todo: number; inProgress: number; review: number; done: number }
  activityLogs?: any[]
}
