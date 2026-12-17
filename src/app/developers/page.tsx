import Link from "next/link";
import { KeyRound, Terminal, Activity, AlertTriangle, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { DEVELOPER_CODE_EXAMPLES } from "@/lib/codeExamples";
import { CodeTabs } from "@/components/CodeTabs";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Developer Documentation",
  description:
    "Quickstart, illustrative HTTP API integration examples (Python, TypeScript, cURL), authentication security, limits, quotas, lifecycle, and observability availability.",
  path: "/developers",
});

const API_OPERATIONS = [
  {
    op: "Create Sandbox",
    method: "POST",
    path: "/v1/sandboxes",
    summary:
      "Provisions a microVM in the specified region (e.g. DEL-NCR-01) with requested vCPU and GiB memory.",
  },
  {
    op: "Execute Command",
    method: "POST",
    path: "/v1/sandboxes/<sandbox-id>/exec",
    summary:
      "Runs a command inside the guest Linux environment and returns stdout, stderr, and exit status.",
  },
  {
    op: "Pause Sandbox",
    method: "POST",
    path: "/v1/sandboxes/<sandbox-id>/pause",
    summary:
      "Suspends vCPU execution so per-second CPU/RAM compute billing drops to ₹0.00/second.",
  },
  {
    op: "Resume Sandbox",
    method: "POST",
    path: "/v1/sandboxes/<sandbox-id>/resume",
    summary:
      "Restores execution state to RUNNING and resumes per-second CPU/RAM metering.",
  },
  {
    op: "Destroy Sandbox",
    method: "DELETE",
    path: "/v1/sandboxes/<sandbox-id>",
    summary:
      "Terminates the microVM, releases ephemeral disk/memory, and finalizes the active billing window.",
  },
];

const ERROR_CODES = [
  {
    status: "401 Unauthorized",
    cause: "Missing, revoked, or malformed WISHELIER_API_KEY bearer token.",
    action: "Verify server-side environment secret and key rotation status.",
  },
  {
    status: "402 / Wallet Paused",
    cause: "Prepaid wallet reached ₹0 balance; active sandboxes auto-paused.",
    action: "Replenish wallet funds before resuming or creating sandboxes.",
  },
  {
    status: "429 Rate / Concurrency Limit",
    cause: "Exceeded plan concurrency cap (e.g., 15 PAYG / 100 Pro) or API burst quota.",
    action: "Destroy idle sandboxes or upgrade concurrency tier.",
  },
  {
    status: "503 Region Capacity / On Request",
    cause: "Requested BOM-01 without provisioning approval or temporary host saturation.",
    action: "Target DEL-NCR-01 or request regional capacity allocation.",
  },
];

export default function DevelopersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            Developers & API Reference
          </p>
          <StatusBadge status="demo" label="Illustrative Endpoints" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Programmatic Sandbox Lifecycle
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          {siteConfig.developer.sdkNotice} Placeholder variables{" "}
          <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#FAFAFA]">
            {siteConfig.developer.apiBaseUrlEnvVar}
          </code>
          ,{" "}
          <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#FAFAFA]">
            {siteConfig.developer.apiKeyEnvVar}
          </code>
          , and{" "}
          <code className="rounded bg-[#18181B] px-1.5 py-0.5 font-mono text-xs text-[#FAFAFA]">
            &lt;sandbox-id&gt;
          </code>{" "}
          are used throughout until pilot onboarding credentials are issued.
        </p>
      </header>

      {/* Quickstart Code Tabs */}
      <section aria-labelledby="quickstart-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <Terminal aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <h2
            id="quickstart-heading"
            className="text-xl font-semibold text-[#FAFAFA]"
          >
            Quickstart: Python, Server-Side TypeScript & cURL
          </h2>
        </div>
        <CodeTabs
          tabs={DEVELOPER_CODE_EXAMPLES}
          title="Illustrative HTTP Lifecycle Requests"
        />
      </section>

      {/* Authentication & API Key Security */}
      <section className="grid gap-6 rounded border border-[#27272A] bg-[#111114] p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <KeyRound aria-hidden="true" className="h-4 w-4" />
            <span>Authentication & API Key Security</span>
          </div>
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Bearer Token Rules & Key Hygiene
          </h2>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • <strong className="text-[#FAFAFA]">Server-side only:</strong>{" "}
              Never embed <code className="font-mono text-[#FAFAFA]">WISHELIER_API_KEY</code>{" "}
              in browser JavaScript, mobile clients, or public repositories.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Creation & Revocation:</strong>{" "}
              Keys are provisioned per pilot workspace and can be revoked
              immediately upon suspected exposure.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Rotation:</strong> Create a
              replacement key, update server secret managers, verify traffic,
              then revoke the previous token (recommended during any Stage 3
              incident advisory).
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Least privilege & quotas:</strong>{" "}
              API permissions and per-key burst limits are enforced at the
              control plane.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]">
            Illustrative Endpoint Reference
          </h3>
          <div className="divide-y divide-[#27272A] rounded border border-[#27272A] bg-[#09090B]">
            {API_OPERATIONS.map((item) => (
              <div key={item.op} className="p-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] text-[#F59E0B]">
                    {item.method}
                  </span>
                  <code className="text-[#FAFAFA]">{item.path}</code>
                </div>
                <p className="mt-1 text-[11px] text-[#A1A1AA]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limits & Quotas Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Platform Limits & Quotas
          </h2>
          <span className="font-mono text-xs text-[#A1A1AA]">
            Only confirmed values are fixed; pending limits are marked explicitly
          </span>
        </div>

        <div className="overflow-hidden rounded border border-[#27272A] bg-[#111114]">
          <div tabIndex={0} role="region" aria-label="Platform limits and quotas" className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#27272A] bg-[#18181B] font-mono uppercase tracking-wider text-[#A1A1AA]">
                  <th scope="col" className="px-4 py-3">
                    Limit / Quota
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Published Value / Scope
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                {siteConfig.developer.limits.map((lim) => (
                  <tr key={lim.metric}>
                    <th
                      scope="row"
                      className="px-4 py-3 font-medium text-[#FAFAFA]"
                    >
                      {lim.metric}
                    </th>
                    <td className="px-4 py-3 font-mono text-[#A1A1AA]">
                      {lim.value}
                    </td>
                    <td className="px-4 py-3">
                      {lim.status === "confirmed" ? (
                        <StatusBadge status="live" label="Confirmed" />
                      ) : (
                        <StatusBadge
                          status="confirmation_required"
                          label="Pending GA"
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Observability & Error Handling */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-[#27272A] bg-[#111114] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Activity aria-hidden="true" className="h-4 w-4" />
            <span>Observability & Billing Records</span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-[#FAFAFA]">
            Telemetry & Audit Availability
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
            Observability features are exposed incrementally and are not
            fabricated in this website:
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#A1A1AA]">
            <li>
              • <strong className="text-[#FAFAFA]">Execution output:</strong>{" "}
              Command stdout/stderr and exit codes returned synchronously per
              exec request.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Billing & usage ledger:</strong>{" "}
              Per-second active CPU and memory intervals recorded against the
              prepaid wallet or monthly commitment.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Security & API audit logs:</strong>{" "}
              Retained internally for 180 rolling days in Indian jurisdiction
              under CERT-In operational procedures.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Live streaming metrics / dashboards:</strong>{" "}
              Real-time guest resource graphs are not exposed in this marketing
              site; customer console integration is planned for pilot cohorts.
            </li>
          </ul>
        </section>

        <section className="rounded border border-[#27272A] bg-[#111114] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <AlertTriangle aria-hidden="true" className="h-4 w-4" />
            <span>Error Handling & Troubleshooting</span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-[#FAFAFA]">
            Common Failure Conditions
          </h2>
          <div className="mt-3 divide-y divide-[#27272A] rounded border border-[#27272A] bg-[#09090B]">
            {ERROR_CODES.map((err) => (
              <div key={err.status} className="p-3 text-xs">
                <p className="font-mono font-semibold text-[#FAFAFA]">
                  {err.status}
                </p>
                <p className="mt-1 text-[#A1A1AA]">{err.cause}</p>
                <p className="mt-0.5 text-[#F59E0B]">{err.action}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Troubleshooting & Billing link */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#27272A] bg-[#18181B] p-5 text-xs">
        <div className="flex items-center gap-2.5 text-[#FAFAFA]">
          <Wrench aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <span>
            Need custom base images or multi-hour sessions? Startup / Pro
            supports 24h persistent sessions and custom images.
          </span>
        </div>
        <Link
          href="/pricing"
          className="font-mono text-xs font-semibold text-[#F59E0B] hover:text-[#FAFAFA]"
        >
          Compare Plans & Billing →
        </Link>
      </section>
    </div>
  );
}
