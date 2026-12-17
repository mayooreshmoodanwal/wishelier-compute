import Link from "next/link";
import { Activity } from "lucide-react";
import { siteConfig, type RegionTelemetryState } from "@/config/site";
import { getServerIntegrationStatus } from "@/lib/env";
import { buildPageMetadata } from "@/lib/metadata";
import { RegionStatusPanel } from "@/components/RegionStatusPanel";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Infrastructure Status",
  description:
    "Published region availability status for Wishelier Compute (DEL-NCR-01, BOM-01, BLR-01). No fabricated historical uptime graphs or synthetic incident logs.",
  path: "/status",
});

const SUPPORTED_STATES: Array<{
  state: RegionTelemetryState;
  meaning: string;
}> = [
  {
    state: "Operational",
    meaning: "Region control plane and host scheduling operating normally.",
  },
  {
    state: "Degraded",
    meaning: "Elevated API latency, partial node capacity limits, or network impairment.",
  },
  {
    state: "Maintenance",
    meaning:
      "Scheduled maintenance window (48h advance notice target for eligible SLA contracts).",
  },
  {
    state: "Unavailable",
    meaning: "Region unreachable or new sandbox creation paused.",
  },
];

export default function StatusPage() {
  const integrationStatus = getServerIntegrationStatus();

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            Platform Status
          </p>
          <StatusBadge
            status={
              integrationStatus.regionStatusEndpointConfigured
                ? "Operational"
                : "confirmation_required"
            }
            label={
              integrationStatus.regionStatusEndpointConfigured
                ? "Live Feed Connected"
                : "Published Static Availability"
            }
          />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Region Availability & Telemetry Transparency
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          {integrationStatus.regionStatusEndpointConfigured
            ? "Connected to configured REGION_STATUS_ENDPOINT."
            : "No live region-health telemetry endpoint is connected in this environment. The values below reflect the published region availability configuration—never synthetic uptime percentages or fabricated incident histories."}
        </p>
      </header>

      <RegionStatusPanel
        liveTelemetryConfigured={
          integrationStatus.regionStatusEndpointConfigured
        }
      />

      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
          <Activity aria-hidden="true" className="h-4 w-4" />
          <span>Supported Live Telemetry Schema</span>
        </div>
        <p className="text-xs text-[#A1A1AA]">
          When{" "}
          <code className="font-mono text-[#FAFAFA]">
            {siteConfig.integrations.regionStatusEndpointEnvVar}
          </code>{" "}
          or{" "}
          <Link href="/api/regions" className="font-mono text-[#F59E0B] underline">
            /api/regions
          </Link>{" "}
          is backed by live probes, regions transition strictly through these
          four states:
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORTED_STATES.map((item) => (
            <div
              key={item.state}
              className="rounded border border-[#27272A] bg-[#09090B] p-4"
            >
              <StatusBadge status={item.state} />
              <p className="mt-2 text-xs text-[#A1A1AA]">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
