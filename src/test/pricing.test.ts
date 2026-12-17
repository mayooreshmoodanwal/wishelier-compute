import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { calculateComputeEstimate, formatInr } from "@/lib/pricing";

describe("Centralized configuration invariants", () => {
  it("enforces exact approved region statuses", () => {
    const del = siteConfig.regions.find((r) => r.code === "DEL-NCR-01");
    const bom = siteConfig.regions.find((r) => r.code === "BOM-01");
    const blr = siteConfig.regions.find((r) => r.code === "BLR-01");

    expect(del?.status).toBe("live");
    expect(bom?.status).toBe("on_request");
    expect(blr?.status).toBe("planned");
    expect(blr?.target).toBe("Q2 2027");
  });

  it("enforces exact approved compute rates and contact boundaries", () => {
    expect(siteConfig.pricing.rates.cpuPerVcpuSecond).toBe(0.00075);
    expect(siteConfig.pricing.rates.memoryPerGiBSecond).toBe(0.00025);
    expect(siteConfig.pricing.referenceSandbox.pricePerHour).toBe(9.0);
    expect(siteConfig.pricing.gst.percentage).toBe(18);
    expect(siteConfig.pricing.gst.sacCode).toBe("998315");
    expect(siteConfig.brand.securityAliasConfigured).toBe(false);
    expect(siteConfig.demo.benchmarksPublished).toBe(false);
  });

  it("restricts contractual SLA strictly to Agency / Scale eligible contracts", () => {
    const payg = siteConfig.pricing.plans.find((p) => p.id === "payg");
    const pro = siteConfig.pricing.plans.find((p) => p.id === "pro");
    const scale = siteConfig.pricing.plans.find((p) => p.id === "scale");

    expect(payg?.slaEligible).toBe(false);
    expect(pro?.slaEligible).toBe(false);
    expect(scale?.slaEligible).toBe("eligible_contracts_only");
    expect(siteConfig.sla.credits.map((c) => c.creditPercent)).toEqual([
      10, 25, 50,
    ]);
  });
});

describe("INR compute cost calculator arithmetic", () => {
  it("computes the exact ₹9.00/hr reference sandbox cost and 18% GST", () => {
    const result = calculateComputeEstimate({
      vcpuPerSandbox: 2,
      memoryGiBPerSandbox: 4,
      concurrentSandboxes: 1,
      activeHoursPerDay: 1,
      operatingDaysPerMonth: 1,
      planId: "payg",
    });

    expect(result.activeSeconds).toBe(3600);
    expect(result.cpuCostInr).toBeCloseTo(5.4, 6);
    expect(result.memoryCostInr).toBeCloseTo(3.6, 6);
    expect(result.totalComputeCostInr).toBeCloseTo(9.0, 6);
    expect(result.gstAmountInr).toBeCloseTo(1.62, 6);
    expect(result.totalWithGstInr).toBeCloseTo(10.62, 6);
    expect(formatInr(result.perSandboxHourlyRateInr)).toBe("₹9.00");
  });

  it("applies Startup / Pro ₹1,500 included monthly compute credit and flags limit exceedance", () => {
    const result = calculateComputeEstimate({
      vcpuPerSandbox: 2,
      memoryGiBPerSandbox: 4,
      concurrentSandboxes: 10,
      activeHoursPerDay: 2,
      operatingDaysPerMonth: 30,
      planId: "pro",
    });

    // 10 * 60 hrs * ₹9 = ₹5,400 compute -> minus ₹1,500 credit = ₹3,900 remaining + ₹2,999 sub = ₹6,899
    expect(result.totalComputeCostInr).toBeCloseTo(5400, 6);
    expect(result.includedComputeCreditInr).toBe(1500);
    expect(result.remainingPayableComputeInr).toBeCloseTo(3900, 6);
    expect(result.subtotalBeforeGstInr).toBeCloseTo(6899, 6);
    expect(result.warnings).toHaveLength(0);

    const overLimit = calculateComputeEstimate({
      vcpuPerSandbox: 2,
      memoryGiBPerSandbox: 4,
      concurrentSandboxes: 150,
      activeHoursPerDay: 2,
      operatingDaysPerMonth: 30,
      planId: "pro",
    });
    expect(overLimit.warnings.length).toBeGreaterThan(0);
  });
});
