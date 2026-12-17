"use client";

import { Check, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatInr } from "@/lib/pricing";
import { usePilotDialog } from "@/components/PilotDialogContext";

export function PricingGrid() {
  const { openPilotDialog } = usePilotDialog();

  return (
    <div className="space-y-8">
      {/* Compute Rate Strip & Reference Sandbox */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded border border-[#27272A] bg-[#111114] p-5 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
            Per-Second Compute Rates (INR · Excl. GST)
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[#27272A] text-[#A1A1AA]">
                  <th scope="col" className="py-2 pr-4">
                    Resource
                  </th>
                  <th scope="col" className="py-2 pr-4 text-right">
                    Rate / Second
                  </th>
                  <th scope="col" className="py-2 text-right">
                    Rate / Hour
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                <tr>
                  <th scope="row" className="py-2.5 pr-4 font-medium text-[#FAFAFA]">
                    CPU (vCPU)
                  </th>
                  <td className="py-2.5 pr-4 text-right text-[#FAFAFA]">
                    ₹{siteConfig.pricing.rates.cpuPerVcpuSecond.toFixed(5)} / vCPU-s
                  </td>
                  <td className="py-2.5 text-right text-[#F59E0B]">
                    ₹{siteConfig.pricing.rates.cpuPerVcpuHour.toFixed(2)} / vCPU-hr
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-2.5 pr-4 font-medium text-[#FAFAFA]">
                    Memory (RAM)
                  </th>
                  <td className="py-2.5 pr-4 text-right text-[#FAFAFA]">
                    ₹{siteConfig.pricing.rates.memoryPerGiBSecond.toFixed(5)} / GiB-s
                  </td>
                  <td className="py-2.5 text-right text-[#F59E0B]">
                    ₹{siteConfig.pricing.rates.memoryPerGiBHour.toFixed(2)} / GiB-hr
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#A1A1AA]">
            Active CPU and RAM are metered per second. When a sandbox is paused
            or hibernated, compute charges drop to ₹0.00/second.
          </p>
        </div>

        <div className="rounded border border-[#27272A] bg-[#111114] p-5 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
            Standard Reference Sandbox
          </p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-[#FAFAFA]">
              {siteConfig.pricing.referenceSandbox.vcpu} vCPU +{" "}
              {siteConfig.pricing.referenceSandbox.memoryGiB} GiB RAM
            </h3>
            <span className="font-mono text-2xl font-semibold text-[#F59E0B]">
              {formatInr(siteConfig.pricing.referenceSandbox.pricePerHour)}/hour
            </span>
          </div>
          <dl className="mt-3 space-y-1.5 border-t border-[#27272A] pt-3 font-mono text-xs text-[#A1A1AA]">
            <div className="flex justify-between">
              <dt>
                CPU ({siteConfig.pricing.referenceSandbox.vcpu} × ₹
                {siteConfig.pricing.rates.cpuPerVcpuHour.toFixed(2)})
              </dt>
              <dd className="text-[#FAFAFA]">
                {formatInr(siteConfig.pricing.referenceSandbox.cpuCostPerHour)}/hr
              </dd>
            </div>
            <div className="flex justify-between">
              <dt>
                RAM ({siteConfig.pricing.referenceSandbox.memoryGiB} × ₹
                {siteConfig.pricing.rates.memoryPerGiBHour.toFixed(2)})
              </dt>
              <dd className="text-[#FAFAFA]">
                {formatInr(
                  siteConfig.pricing.referenceSandbox.memoryCostPerHour
                )}
                /hr
              </dd>
            </div>
            <div className="flex justify-between border-t border-[#27272A] pt-1.5 text-[#FAFAFA]">
              <dt>Paused / hibernated compute charge</dt>
              <dd className="text-[#22C55E]">₹0.00/sec</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-[#A1A1AA]">
            {siteConfig.pricing.referenceSandbox.pausedCaveat}
          </p>
        </div>
      </div>

      {/* Three Plans */}
      <div className="grid gap-5 lg:grid-cols-3">
        {siteConfig.pricing.plans.map((plan) => (
          <article
            key={plan.id}
            className={`flex flex-col justify-between rounded border p-6 ${
              plan.id === "pro"
                ? "border-[#F59E0B]/70 bg-[#18181B]"
                : "border-[#27272A] bg-[#111114]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#FAFAFA]">
                  {plan.name}
                </h3>
                <span className="rounded border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  {plan.monthlyCommit ? "Monthly Commit" : "Prepaid"}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-mono text-3xl font-semibold text-[#FAFAFA]">
                  {formatInr(plan.monthlyPrice, 0)}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  / month (excl. GST)
                </span>
              </div>

              <p className="mt-2 text-xs text-[#A1A1AA]">
                {plan.availabilitySummary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#27272A] pt-4 text-xs text-[#FAFAFA]">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded border border-[#27272A] bg-[#09090B] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                  Terms & Boundaries
                </p>
                <ul className="mt-1.5 space-y-1 text-[11px] text-[#A1A1AA]">
                  {plan.restrictions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  openPilotDialog({
                    region: "DEL-NCR-01",
                  })
                }
                className={`w-full rounded px-4 py-2.5 text-center font-mono text-xs font-semibold transition-colors duration-150 ${
                  plan.id === "pro"
                    ? "bg-[#F59E0B] text-[#09090B] hover:bg-[#F59E0B]/90"
                    : "border border-[#27272A] bg-[#09090B] text-[#FAFAFA] hover:border-[#52525B]"
                }`}
              >
                Request {plan.name} Pilot
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* GST & Additional Services Note */}
      <div className="flex items-start gap-3 rounded border border-[#27272A] bg-[#111114] p-4 text-xs text-[#A1A1AA]">
        <Info
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
        />
        <div className="space-y-1 leading-relaxed">
          <p className="text-[#FAFAFA]">{siteConfig.pricing.explanatoryNote}</p>
          <p>
            GST ({siteConfig.pricing.gst.percentage}%, SAC{" "}
            {siteConfig.pricing.gst.sacCode} —{" "}
            {siteConfig.pricing.gst.sacDescription}):{" "}
            {siteConfig.pricing.gst.disclosure}
          </p>
        </div>
      </div>
    </div>
  );
}
