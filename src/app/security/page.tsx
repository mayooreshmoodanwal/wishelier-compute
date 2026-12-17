import Link from "next/link";
import { Shield, Clock, FileCheck, UserCheck, Mail, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Security & Incident Operations",
  description:
    "Technical security posture for Wishelier Compute: isolation controls, CERT-In Section 70B(6) operations, 4-stage incident response, KYC verification boundaries, and security contact.",
  path: "/security",
});

const SECURITY_CATEGORIES = [
  {
    category: "1. Implemented Architecture & Controls",
    badge: { status: "live" as const, label: "Technical Boundary" },
    points: [
      "Per-sandbox Linux/KVM hardware virtualization with AWS Firecracker VMM and minimal device model.",
      "Jailer process confinement (chroot, cgroups, namespaces, seccomp) and host-level network isolation.",
      "Server-side API bearer token authentication and zero-exposure of private gateway/control keys to client code.",
    ],
  },
  {
    category: "2. Current Operating Policies",
    badge: { status: "limited_availability" as const, label: "Operational Policy" },
    points: [
      "180-day rolling ICT security log retention within Indian jurisdiction.",
      "Time synchronization configured against NIC, NPL, or NIC/NPL-traceable NTP sources.",
      "Role-restricted handling of KYC and subscriber verification records.",
    ],
  },
  {
    category: "3. Underlying Infrastructure-Provider Assurances",
    badge: { status: "confirmation_required" as const, label: "Facility-Level Only" },
    points: [
      siteConfig.compliance.infrastructureProviderNote,
      "Facility-level ISO/IEC 27001 certifications and SOC 2 Type II independent attestation reports belong to the underlying data-center provider, not Wishelier.",
    ],
  },
  {
    category: "4. Planned Organizational Certifications",
    badge: { status: "planned" as const, label: "2027 Roadmap" },
    points: [
      `ISO/IEC 27001 (${siteConfig.compliance.iso27001Roadmap}).`,
      `SOC 2 Type I (${siteConfig.compliance.soc2Type1Roadmap}).`,
      "Wishelier does not claim or display organizational ISO 27001 or SOC 2 certifications today.",
    ],
  },
  {
    category: "5. Future Regulatory Obligations",
    badge: { status: "planned" as const, label: "Phased Commencement" },
    points: [
      "DPDP Rules, 2025 Rule 7 breach notification obligations scheduled to take effect on 13 May 2027 (18 months post-publication).",
      "Ongoing alignment reviewed against published government notifications prior to commencement.",
    ],
  },
];

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          Security & Operations
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Technical Security Posture & Incident Response
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          Written for security reviewers, engineering leads, and enterprise
          procurement teams. This page strictly separates current controls,
          operating policies, infrastructure-provider assurances, planned 2027
          audits, and future statutory effective dates.
        </p>
      </header>

      {/* 5-Category Separation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Assurance & Control Separation
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_CATEGORIES.map((item) => (
            <article
              key={item.category}
              className="rounded border border-[#27272A] bg-[#111114] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#FAFAFA]">
                  {item.category}
                </h3>
                <StatusBadge
                  status={item.badge.status}
                  label={item.badge.label}
                />
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
                {item.points.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* CERT-In Directions */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-6">
        <div className="border-b border-[#27272A] pb-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
            CERT-In Directions · Section 70B(6), IT Act 2000
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#FAFAFA]">
            Security Logs, Time Synchronization & Subscriber Records
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 text-xs leading-relaxed text-[#A1A1AA]">
          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              1. 180-Day ICT Security Log Retention
            </h3>
            <p>
              Relevant ICT system, control-plane, and host security logs are
              retained securely for a rolling period of{" "}
              <strong className="font-mono text-[#FAFAFA]">
                {siteConfig.compliance.certInLogRetentionDays} days
              </strong>{" "}
              within Indian jurisdiction and made available to CERT-In when
              required or alongside reportable incident filings.
            </p>
            <p className="text-[11px]">
              Note: 180-day security log retention is distinct from subscriber
              onboarding records below.
            </p>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              2. 5-Year Subscriber Record Retention
            </h3>
            <p>
              Specified subscriber/customer records (validated name, period of
              hire, allotted/used IPs, registration email/IP/timestamp, service
              purpose, validated address & contact numbers, and ownership pattern)
              are retained for{" "}
              <strong className="font-mono text-[#FAFAFA]">
                {siteConfig.compliance.certInSubscriberRecordRetentionYears}{" "}
                years
              </strong>{" "}
              (or longer where required by law) after cancellation/withdrawal.
            </p>
            <p className="text-[11px]">
              This applies to specified subscriber KYC records—not to customer
              application workloads or ephemeral VM data.
            </p>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              3. NIC / NPL NTP Synchronization & Reporting
            </h3>
            <p>
              Platform ICT clocks synchronize against{" "}
              {siteConfig.compliance.ntpSources.join(", ")} so log timestamps
              correlate deterministically.
            </p>
            <p>
              Reportable cybersecurity incidents are filed within{" "}
              <strong className="font-mono text-[#FAFAFA]">
                {siteConfig.compliance.certInIncidentReportingHours} hours
              </strong>{" "}
              of noticing or being brought to notice (not every routine service
              degradation constitutes a reportable cybersecurity incident).
            </p>
          </div>
        </div>
      </section>

      {/* 4-Stage Incident Response */}
      <section className="space-y-5">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Clock aria-hidden="true" className="h-4 w-4" />
            <span>Four-Stage Incident Response Statement</span>
          </div>
          <h2 className="text-xl font-semibold text-[#FAFAFA]">
            Operational Targets vs. Statutory Deadlines
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Internal operational targets are never mislabeled as statutory
            deadlines, and Board reporting timelines are explicitly separated
            from customer communication timelines.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {siteConfig.incidentResponse.stages.map((stage) => (
            <article
              key={stage.stage}
              className="flex flex-col justify-between rounded border border-[#27272A] bg-[#111114] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#F59E0B]">
                    STAGE {stage.stage}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      stage.isStatutoryDeadline
                        ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]"
                        : "border-[#27272A] bg-[#18181B] text-[#FAFAFA]"
                    }`}
                  >
                    {stage.isStatutoryDeadline
                      ? "Statutory Deadline"
                      : "Internal Target / Process"}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#FAFAFA]">
                  {stage.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F59E0B]">
                  {stage.timeframeLabel}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                  {stage.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[#27272A] pt-3 text-[11px] text-[#A1A1AA]">
                {stage.clarification}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* KYC & Corporate Verification */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-5">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
          <UserCheck aria-hidden="true" className="h-4 w-4" />
          <span>KYC & Corporate Verification Boundaries</span>
        </div>
        <h2 className="text-xl font-semibold text-[#FAFAFA]">
          Pilot Intake vs. Production Account Onboarding
        </h2>
        <p className="text-xs text-[#A1A1AA]">
          Pilot-interest collection is distinct from production account KYC.
          Customer records are collected only for verification, billing,
          security, and applicable regulatory obligations—stored with
          role-based access control and never exposed in public buckets or
          frontend bundles.
        </p>

        <div className="grid gap-4 md:grid-cols-3 text-xs">
          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              All Customer Accounts
            </h3>
            <ul className="space-y-1 text-[#A1A1AA]">
              <li>• Verified email address</li>
              <li>• Verified Indian mobile number</li>
              <li>• Validated billing details</li>
              <li>• Applicable CERT-In subscriber record fields</li>
            </ul>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              B2B GST Invoices
            </h3>
            <ul className="space-y-1 text-[#A1A1AA]">
              <li>• Valid 15-digit GSTIN</li>
              <li>• Registered business name</li>
              <li>• Registered business address & billing details</li>
              <li>
                • No CIN demanded from sole proprietorships or ordinary
                partnerships simply to issue a GST invoice
              </li>
            </ul>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              Enterprise Postpaid (Net-15 / MSA)
            </h3>
            <ul className="space-y-1 text-[#A1A1AA]">
              <li>• Company PAN</li>
              <li>• CIN (companies) / LLPIN (LLPs where applicable)</li>
              <li>• Registered address & authorized signatory details</li>
              <li>• Billing/finance contacts & signed MSA documentation</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Security Contact Disclosure */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#27272A] bg-[#18181B] p-5 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono font-semibold text-[#FAFAFA]">
            <Mail aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
            <span>Security Vulnerability & Incident Contact</span>
          </div>
          <p className="text-[#A1A1AA]">
            Active contact:{" "}
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="font-mono text-[#FAFAFA] underline underline-offset-2 hover:text-[#F59E0B]"
            >
              {siteConfig.brand.email}
            </a>
            . Planned alias{" "}
            <code className="font-mono text-[#A1A1AA]">
              {siteConfig.brand.securityEmail}
            </code>{" "}
            is not yet active and will only be advertised once configured and
            tested.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/compliance"
            className="inline-flex items-center gap-1.5 rounded border border-[#27272A] bg-[#111114] px-3 py-2 font-mono text-xs text-[#FAFAFA] hover:border-[#52525B]"
          >
            <FileCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Compliance Roadmap</span>
          </Link>
          <Link
            href="/legal/security-residency"
            className="inline-flex items-center gap-1.5 rounded border border-[#27272A] bg-[#111114] px-3 py-2 font-mono text-xs text-[#F59E0B] hover:border-[#F59E0B]"
          >
            <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Security & Residency Policy</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
