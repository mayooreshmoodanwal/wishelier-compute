"use client";

import { Server, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { StatusBadge } from "@/components/StatusBadge";
import { usePilotDialog } from "@/components/PilotDialogContext";

export function RegionStatusPanel({
  liveTelemetryConfigured = false,
}: {
  liveTelemetryConfigured?: boolean;
}) {
  const { openPilotDialog } = usePilotDialog();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#27272A] bg-[#18181B] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-[#FAFAFA]">
          <Server aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <span className="font-mono font-medium">
            {liveTelemetryConfigured
              ? "Live Region Telemetry Endpoint Connected"
              : "Published Region Availability Status"}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#A1A1AA]">
          {liveTelemetryConfigured
            ? "Endpoint: REGION_STATUS_ENDPOINT"
            : "Static configuration · Not real-time health telemetry"}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {siteConfig.regions.map((region) => (
          <article
            key={region.code}
            className="flex flex-col justify-between rounded border border-[#27272A] bg-[#111114] p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#FAFAFA]">
                  {region.code}
                </span>
                <StatusBadge
                  status={region.status}
                  label={
                    region.target
                      ? `${region.label} · ${region.target}`
                      : region.label
                  }
                />
              </div>

              <h3 className="mt-3 text-base font-semibold text-[#FAFAFA]">
                {region.name}, {region.country}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {region.description}
              </p>
            </div>

            <div className="mt-5 border-t border-[#27272A] pt-3">
              {region.status === "live" ? (
                <button
                  type="button"
                  onClick={() => openPilotDialog({ region: "DEL-NCR-01" })}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22C55E] transition-colors duration-150 hover:text-[#FAFAFA]"
                >
                  <span>Request DEL-NCR-01 pilot access</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              ) : region.status === "on_request" ? (
                <button
                  type="button"
                  onClick={() => openPilotDialog({ region: "BOM-01" })}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] transition-colors duration-150 hover:text-[#FAFAFA]"
                >
                  <span>Request Mumbai provisioning</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Not currently bookable · Target {region.target}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
