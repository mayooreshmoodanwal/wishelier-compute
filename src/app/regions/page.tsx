import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getServerIntegrationStatus } from "@/lib/env";
import { buildPageMetadata } from "@/lib/metadata";
import { RegionStatusPanel } from "@/components/RegionStatusPanel";

export const metadata = buildPageMetadata({
  title: "Regions & Data Residency",
  description:
    "Published availability for Delhi NCR (DEL-NCR-01 Live), Mumbai (BOM-01 On Request), and Bengaluru (BLR-01 Planned Q2 2027), plus Indian data residency scope.",
  path: "/regions",
});

const RESIDENCY_SUBSYSTEMS = [
  { area: "Workload Compute (MicroVMs)", scope: "Delhi NCR (DEL-NCR-01) / India" },
  { area: "Ephemeral & Persistent Disks", scope: "Regional host storage in India" },
  { area: "Snapshots & VM State", scope: "Regional storage scope — full flow verification pending GA" },
  { area: "Control-Plane & Billing Records", scope: "Designed for Indian infrastructure; exact subprocessor list published at GA" },
  { area: "Security & Audit Logs (180 days)", scope: "Maintained within Indian jurisdiction per CERT-In Directions" },
  { area: "Notifications / Support / Subprocessors", scope: "Any third-party processor outside India will be explicitly disclosed before GA" },
];

export default function RegionsPage() {
  const integrationStatus = getServerIntegrationStatus();

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          Regions & Residency Scope
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Indian Infrastructure Regions
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          DEL-NCR-01 is the active primary launch region. Mumbai (BOM-01) is
          provisioned on demand subject to infrastructure confirmation.
          Bengaluru (BLR-01) is planned for Q2 2027 and is not currently
          bookable.
        </p>
      </header>

      <RegionStatusPanel
        liveTelemetryConfigured={
          integrationStatus.regionStatusEndpointConfigured
        }
      />

      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
        <h2 className="text-xl font-semibold text-[#FAFAFA]">
          Data Residency Commitment & Verification Scope
        </h2>
        <p className="text-xs leading-relaxed text-[#A1A1AA]">
          {siteConfig.compliance.indiaDataResidencyStatement} Wishelier presents
          this Indian data-residency model as a product and infrastructure
          commitment rather than claiming Indian law universally requires all
          customer data to stay in India. An absolute &ldquo;100% Indian data
          residency&rdquo; claim will only be made once every subsystem below—including
          backups, monitoring telemetry, support ticketing, and notification
          providers—is verified end-to-end.
        </p>

        <div className="overflow-x-auto rounded border border-[#27272A] bg-[#09090B]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#27272A] bg-[#18181B] font-mono uppercase tracking-wider text-[#A1A1AA]">
                <th scope="col" className="px-4 py-2.5">
                  Subsystem
                </th>
                <th scope="col" className="px-4 py-2.5">
                  Current Scope & Disclosure
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]">
              {RESIDENCY_SUBSYSTEMS.map((row) => (
                <tr key={row.area}>
                  <th scope="row" className="px-4 py-2.5 font-medium text-[#FAFAFA]">
                    {row.area}
                  </th>
                  <td className="px-4 py-2.5 text-[#A1A1AA]">{row.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#A1A1AA]">
          See{" "}
          <Link
            href="/legal/security-residency"
            className="text-[#F59E0B] underline underline-offset-2"
          >
            Security & Data Residency Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/compliance"
            className="text-[#F59E0B] underline underline-offset-2"
          >
            Compliance Roadmap
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
