import { siteConfig, type PlanDefinition } from "@/config/site";

export interface CostCalculatorInput {
  vcpuPerSandbox: number;
  memoryGiBPerSandbox: number;
  concurrentSandboxes: number;
  activeHoursPerDay: number;
  operatingDaysPerMonth: number;
  planId: PlanDefinition["id"];
}

export interface CostCalculatorBreakdown {
  activeSeconds: number;
  activeHoursTotal: number;
  cpuCostInr: number;
  memoryCostInr: number;
  totalComputeCostInr: number;
  monthlySubscriptionInr: number;
  includedComputeCreditInr: number;
  remainingPayableComputeInr: number;
  subtotalBeforeGstInr: number;
  gstAmountInr: number;
  totalWithGstInr: number;
  perSandboxHourlyRateInr: number;
  plan: PlanDefinition;
  warnings: string[];
}

function clampFinite(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Pure deterministic INR compute calculator derived strictly from centralized rates.
 * Retains full internal floating-point precision until display formatting.
 */
export function calculateComputeEstimate(
  rawInput: CostCalculatorInput
): CostCalculatorBreakdown {
  const vcpuPerSandbox = clampFinite(rawInput.vcpuPerSandbox, 1, 32);
  const memoryGiBPerSandbox = clampFinite(rawInput.memoryGiBPerSandbox, 0.5, 128);
  const concurrentSandboxes = clampFinite(rawInput.concurrentSandboxes, 1, 2000);
  const activeHoursPerDay = clampFinite(rawInput.activeHoursPerDay, 0, 24);
  const operatingDaysPerMonth = clampFinite(
    rawInput.operatingDaysPerMonth,
    1,
    31
  );

  const plan =
    siteConfig.pricing.plans.find((p) => p.id === rawInput.planId) ??
    siteConfig.pricing.plans[0];

  const activeSecondsPerSandbox = activeHoursPerDay * 3600 * operatingDaysPerMonth;
  const activeHoursTotal = activeHoursPerDay * operatingDaysPerMonth;

  const cpuCostInr =
    concurrentSandboxes *
    vcpuPerSandbox *
    siteConfig.pricing.rates.cpuPerVcpuSecond *
    activeSecondsPerSandbox;

  const memoryCostInr =
    concurrentSandboxes *
    memoryGiBPerSandbox *
    siteConfig.pricing.rates.memoryPerGiBSecond *
    activeSecondsPerSandbox;

  const totalComputeCostInr = cpuCostInr + memoryCostInr;
  const monthlySubscriptionInr = plan.monthlyPrice;

  // Startup / Pro includes ₹1,500 monthly compute credit.
  // Agency / Scale's ₹35,000 is modeled as a prepaid monthly compute commitment
  // applied toward compute usage in this estimator, while PAYG has ₹0 commitment.
  let includedComputeCreditInr = 0;
  let remainingPayableComputeInr = totalComputeCostInr;

  if (plan.id === "pro") {
    includedComputeCreditInr = plan.monthlyComputeCredit ?? 0;
    remainingPayableComputeInr = Math.max(
      0,
      totalComputeCostInr - includedComputeCreditInr
    );
  } else if (plan.id === "scale") {
    includedComputeCreditInr = plan.monthlyPrice;
    remainingPayableComputeInr = Math.max(
      0,
      totalComputeCostInr - includedComputeCreditInr
    );
  }

  const subtotalBeforeGstInr =
    monthlySubscriptionInr + remainingPayableComputeInr;
  const gstAmountInr = subtotalBeforeGstInr * siteConfig.pricing.gst.rate;
  const totalWithGstInr = subtotalBeforeGstInr + gstAmountInr;

  const perSandboxHourlyRateInr =
    vcpuPerSandbox * siteConfig.pricing.rates.cpuPerVcpuHour +
    memoryGiBPerSandbox * siteConfig.pricing.rates.memoryPerGiBHour;

  const warnings: string[] = [];
  if (
    plan.maxConcurrentSandboxes !== undefined &&
    concurrentSandboxes > plan.maxConcurrentSandboxes
  ) {
    warnings.push(
      `${plan.name} supports up to ${plan.maxConcurrentSandboxes} concurrent sandboxes (${concurrentSandboxes} selected).`
    );
  }
  if (
    plan.maxSessionHours !== undefined &&
    activeHoursPerDay > plan.maxSessionHours
  ) {
    warnings.push(
      `${plan.name} limits individual continuous sessions to ${plan.maxSessionHours} hour(s); ${activeHoursPerDay} hours/day requires multiple sessions.`
    );
  }

  return {
    activeSeconds: activeSecondsPerSandbox,
    activeHoursTotal,
    cpuCostInr,
    memoryCostInr,
    totalComputeCostInr,
    monthlySubscriptionInr,
    includedComputeCreditInr,
    remainingPayableComputeInr,
    subtotalBeforeGstInr,
    gstAmountInr,
    totalWithGstInr,
    perSandboxHourlyRateInr,
    plan,
    warnings,
  };
}

export function formatInr(amount: number, decimals = 2): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}
