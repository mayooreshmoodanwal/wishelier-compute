"use client";

import { useState, useId } from "react";
import { AlertTriangle, Calculator } from "lucide-react";
import { siteConfig, type PlanDefinition } from "@/config/site";
import { calculateComputeEstimate, formatInr } from "@/lib/pricing";

export function CostCalculator({
  defaultPlanId = "payg",
}: {
  defaultPlanId?: PlanDefinition["id"];
}) {
  const [vcpu, setVcpu] = useState<number>(
    siteConfig.pricing.referenceSandbox.vcpu
  );
  const [memoryGiB, setMemoryGiB] = useState<number>(
    siteConfig.pricing.referenceSandbox.memoryGiB
  );
  const [concurrency, setConcurrency] = useState<number>(5);
  const [activeHoursPerDay, setActiveHoursPerDay] = useState<number>(4);
  const [operatingDays, setOperatingDays] = useState<number>(30);
  const [planId, setPlanId] = useState<PlanDefinition["id"]>(defaultPlanId);

  const idPrefix = useId();
  const estimate = calculateComputeEstimate({
    vcpuPerSandbox: vcpu,
    memoryGiBPerSandbox: memoryGiB,
    concurrentSandboxes: concurrency,
    activeHoursPerDay,
    operatingDaysPerMonth: operatingDays,
    planId,
  });

  return (
    <div
      id="cost-calculator"
      className="rounded border border-[#27272A] bg-[#111114]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#18181B] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Calculator aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <h3 className="text-sm font-semibold text-[#FAFAFA]">
            Interactive INR Compute Cost Calculator
          </h3>
        </div>
        <span className="font-mono text-xs text-[#A1A1AA]">
          Per-second arithmetic · Excl. {siteConfig.pricing.gst.percentage}% GST
        </span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-6">
          <fieldset className="space-y-2">
            <legend className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
              Plan Selection
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {siteConfig.pricing.plans.map((plan) => {
                const selected = plan.id === planId;
                return (
                  <label
                    key={plan.id}
                    className={`flex cursor-pointer flex-col rounded border p-3 transition-colors duration-150 ${
                      selected
                        ? "border-[#F59E0B] bg-[#18181B]"
                        : "border-[#27272A] bg-[#09090B] hover:border-[#52525B]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${idPrefix}-plan`}
                      value={plan.id}
                      checked={selected}
                      onChange={() => setPlanId(plan.id)}
                      className="sr-only"
                    />
                    <span className="text-xs font-semibold text-[#FAFAFA]">
                      {plan.name}
                    </span>
                    <span className="mt-1 font-mono text-xs text-[#F59E0B]">
                      {formatInr(plan.monthlyPrice, 0)}/mo
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${idPrefix}-vcpu`}
                className="flex items-center justify-between text-xs font-medium text-[#FAFAFA]"
              >
                <span>vCPUs per sandbox</span>
                <span className="font-mono text-[#F59E0B]">{vcpu} vCPU</span>
              </label>
              <input
                id={`${idPrefix}-vcpu`}
                type="number"
                min={1}
                max={32}
                step={1}
                value={vcpu}
                onChange={(e) =>
                  setVcpu(Math.max(1, Math.min(32, Number(e.target.value) || 1)))
                }
                className="mt-1.5 w-full rounded border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-sm text-[#FAFAFA] focus:border-[#52525B]"
              />
              <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                ₹{siteConfig.pricing.rates.cpuPerVcpuSecond.toFixed(5)} / vCPU-sec
              </p>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-memory`}
                className="flex items-center justify-between text-xs font-medium text-[#FAFAFA]"
              >
                <span>Memory per sandbox (GiB)</span>
                <span className="font-mono text-[#F59E0B]">
                  {memoryGiB} GiB
                </span>
              </label>
              <input
                id={`${idPrefix}-memory`}
                type="number"
                min={1}
                max={128}
                step={1}
                value={memoryGiB}
                onChange={(e) =>
                  setMemoryGiB(
                    Math.max(1, Math.min(128, Number(e.target.value) || 1))
                  )
                }
                className="mt-1.5 w-full rounded border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-sm text-[#FAFAFA] focus:border-[#52525B]"
              />
              <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                ₹{siteConfig.pricing.rates.memoryPerGiBSecond.toFixed(5)} / GiB-sec
              </p>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-concurrency`}
                className="flex items-center justify-between text-xs font-medium text-[#FAFAFA]"
              >
                <span>Concurrent sandboxes</span>
                <span className="font-mono text-[#F59E0B]">{concurrency}</span>
              </label>
              <input
                id={`${idPrefix}-concurrency`}
                type="number"
                min={1}
                max={2000}
                step={1}
                value={concurrency}
                onChange={(e) =>
                  setConcurrency(
                    Math.max(1, Math.min(2000, Number(e.target.value) || 1))
                  )
                }
                className="mt-1.5 w-full rounded border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-sm text-[#FAFAFA] focus:border-[#52525B]"
              />
              <p className="mt-1 text-[11px] text-[#A1A1AA]">
                Running simultaneously during active hours
              </p>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-hours`}
                className="flex items-center justify-between text-xs font-medium text-[#FAFAFA]"
              >
                <span>Avg. active hours / day</span>
                <span className="font-mono text-[#F59E0B]">
                  {activeHoursPerDay} hrs
                </span>
              </label>
              <input
                id={`${idPrefix}-hours`}
                type="number"
                min={0}
                max={24}
                step={0.5}
                value={activeHoursPerDay}
                onChange={(e) =>
                  setActiveHoursPerDay(
                    Math.max(0, Math.min(24, Number(e.target.value) || 0))
                  )
                }
                className="mt-1.5 w-full rounded border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-sm text-[#FAFAFA] focus:border-[#52525B]"
              />
              <p className="mt-1 text-[11px] text-[#A1A1AA]">
                Paused compute billed at ₹0.00/sec
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-days`}
              className="flex items-center justify-between text-xs font-medium text-[#FAFAFA]"
            >
              <span>Operating days / month</span>
              <span className="font-mono text-[#F59E0B]">
                {operatingDays} days
              </span>
            </label>
            <input
              id={`${idPrefix}-days`}
              type="range"
              min={1}
              max={31}
              step={1}
              value={operatingDays}
              onChange={(e) => setOperatingDays(Number(e.target.value))}
              className="mt-2 w-full accent-[#F59E0B]"
            />
          </div>

          {estimate.warnings.length > 0 ? (
            <div
              role="status"
              className="rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-3 text-xs text-[#F59E0B]"
            >
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Plan Limit Notice</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#FAFAFA]">
                {estimate.warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Breakdown */}
        <div className="flex flex-col justify-between rounded border border-[#27272A] bg-[#09090B] p-5 lg:col-span-6">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#27272A] pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Estimated Monthly Total (Incl. {siteConfig.pricing.gst.percentage}% GST)
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-[#FAFAFA]">
                  {formatInr(estimate.totalWithGstInr)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  Per sandbox / active hr
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-[#F59E0B]">
                  {formatInr(estimate.perSandboxHourlyRateInr)}/hr
                </p>
              </div>
            </div>

            <dl className="mt-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>
                  Active seconds / sandbox ({estimate.activeHoursTotal.toFixed(1)} hrs)
                </dt>
                <dd className="text-[#FAFAFA]">
                  {estimate.activeSeconds.toLocaleString("en-IN")} s
                </dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>
                  Estimated CPU cost ({concurrency} × {vcpu} vCPU)
                </dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.cpuCostInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>
                  Estimated memory cost ({concurrency} × {memoryGiB} GiB)
                </dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.memoryCostInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#27272A] pt-2 font-medium text-[#FAFAFA]">
                <dt>Total gross compute usage</dt>
                <dd>{formatInr(estimate.totalComputeCostInr)}</dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>
                  {estimate.plan.name}{" "}
                  {estimate.plan.monthlyCommit
                    ? "monthly commitment"
                    : "monthly subscription"}
                </dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.monthlySubscriptionInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>Included compute credit / commit offset</dt>
                <dd className="text-[#22C55E]">
                  -{formatInr(estimate.includedComputeCreditInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>Estimated remaining payable compute</dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.remainingPayableComputeInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-t border-[#27272A] pt-2 text-[#A1A1AA]">
                <dt>Subtotal before GST</dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.subtotalBeforeGstInr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 text-[#A1A1AA]">
                <dt>
                  GST ({siteConfig.pricing.gst.percentage}% · SAC{" "}
                  {siteConfig.pricing.gst.sacCode})
                </dt>
                <dd className="text-[#FAFAFA]">
                  {formatInr(estimate.gstAmountInr)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 rounded border border-[#27272A] bg-[#111114] p-3 text-[11px] leading-relaxed text-[#A1A1AA]">
            <p className="font-semibold text-[#FAFAFA]">
              Estimator Assumptions (Not a guaranteed invoice)
            </p>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
              <li>
                Concurrency assumes {concurrency}{" "}
                {concurrency === 1 ? "sandbox" : "sandboxes"} active
                simultaneously for {activeHoursPerDay}{" "}
                {activeHoursPerDay === 1 ? "hour" : "hours"}/day across{" "}
                {operatingDays} {operatingDays === 1 ? "day" : "days"}.
              </li>
              <li>
                Paused/hibernated compute time is excluded (₹0.00/sec for CPU/RAM).
              </li>
              <li>
                Separate storage, snapshot, disk, egress, and ancillary charges
                are excluded pending GA rate publication.
              </li>
              <li>
                GST at {siteConfig.pricing.gst.percentage}% is computed separately.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
