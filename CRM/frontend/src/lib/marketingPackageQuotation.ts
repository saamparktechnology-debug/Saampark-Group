import type { DigitalMarketingPackage } from "@/types/digitalMarketing"

/** Map package features → quotation deliverable/scope lines (one feature per line). */
export function featuresToDeliverables(
  pkg: DigitalMarketingPackage | null | undefined,
) {
  const features = Array.isArray(pkg?.features) ? pkg!.features! : []
  const duration = pkg?.packageDuration || `${pkg?.durationMonths || 1} month`
  return features.map((feature, index) => ({
    id: `feat-${index + 1}`,
    title: feature,
    description: feature,
    duration: String(duration),
  }))
}

/** Single commercial line for pricing = monthly × months (prefer packagePrice, else base × months). */
export function packageToPricingItem(
  pkg: DigitalMarketingPackage | null | undefined,
  docScheme: "gst" | "nongst" = "gst",
) {
  const months = Math.max(1, Number(pkg?.durationMonths) || 1)
  const monthly = Number(pkg?.baseMonthlyPrice) || 0
  const packaged = Number(pkg?.packagePrice) || 0
  // Prefer explicit packagePrice; if missing/zero, compute monthly × duration
  const rate = packaged > 0 ? packaged : monthly * months
  const gstRate = docScheme === "gst" ? 18 : 0
  const gstAmount = docScheme === "gst" ? Math.round(rate * (gstRate / 100)) : 0
  return {
    id: "mktg-pkg-1",
    serviceName: `Digital Marketing Retainer - ${pkg?.planName || "Package"} (${months} mo)`,
    description: (pkg?.features || []).join("; "),
    sacCode: "998311",
    qty: 1,
    rate,
    unit: months > 1 ? `${months} Months` : "Month",
    gstRate,
    gstAmount,
    charges: [] as any[],
    totalAmount: rate + gstAmount,
  }
}
