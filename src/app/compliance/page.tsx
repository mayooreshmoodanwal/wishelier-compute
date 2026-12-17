import Link from "next/link";
import { Award, Cpu, Scale, Server, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Compliance, DPDP & Audit Roadmap",
  description:
    "Wishelier Compute compliance posture: planned 2027 ISO 27001 / SOC 2 Type I audits, infrastructure provider assurances, DPDP 2027 Rule 7 timeline, and no-AI-training commitment.",
  path: "/compliance",
});

export default function CompliancePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          Compliance & Governance
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Audit Roadmap, DPDP Framework & Code Privacy
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          {siteConfig.compliance.dpdpFrameworkStatement} Wishelier reports
          current controls accurately and labels planned certifications and
          future regulatory effective dates explicitly.
        </p>
      </header>

      {/* Audit Roadmap vs Provider Assurances */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
              <Award aria-hidden="true" className="h-4 w-4" />
              <span>Wishelier Organizational Audit Roadmap</span>
            </div>
            <StatusBadge status="planned" label="Roadmap 2027" />
          </div>

          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Planned Organizational Certifications
          </h2>

          <div className="overflow-x-auto rounded border border-[#27272A] bg-[#09090B]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#27272A] bg-[#18181B] font-mono uppercase tracking-wider text-[#A1A1AA]">
                  <th scope="col" className="px-4 py-2.5">
                    Audit / Certification
                  </th>
                  <th scope="col" className="px-4 py-2.5">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                <tr>
                  <th scope="row" className="px-4 py-3 font-medium text-[#FAFAFA]">
                    ISO/IEC 27001
                  </th>
                  <td className="px-4 py-3 font-mono text-[#F59E0B]">
                    {siteConfig.compliance.iso27001Roadmap}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-medium text-[#FAFAFA]">
                    SOC 2 Type I
                  </th>
                  <td className="px-4 py-3 font-mono text-[#F59E0B]">
                    {siteConfig.compliance.soc2Type1Roadmap}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            Wishelier does not claim &ldquo;Certified&rdquo;, &ldquo;Compliant&rdquo;,
            or &ldquo;Audited&rdquo; status and does not display ISO or SOC 2
            trust badges until independent audits are completed and verified
            reports exist.
          </p>
        </section>

        <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
              <Server aria-hidden="true" className="h-4 w-4" />
              <span>Infrastructure-Provider Assurances</span>
            </div>
            <StatusBadge
              status="confirmation_required"
              label="Facility-Level Only"
            />
          </div>

          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Underlying Indian Data Center Facilities
          </h2>
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            {siteConfig.compliance.infrastructureProviderNote}
          </p>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • Facility-level <strong className="text-[#FAFAFA]">ISO/IEC 27001</strong>{" "}
              certifications and <strong className="text-[#FAFAFA]">SOC 2 Type II</strong>{" "}
              independent attestation reports apply strictly to the underlying
              data-center provider’s physical/facility controls—not to
              Wishelier’s control plane.
            </li>
            <li>
              • SOC 2 Type II is an independent attestation report rather than
              an ISO-style certification.
            </li>
            <li>
              • Specific provider names and regional facility certificates are
              shared with enterprise procurement once documented and scope-verified
              per deployment region.
            </li>
          </ul>
        </section>
      </div>

      {/* DPDP Act 2023 & Rules 2025 */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] pb-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Scale aria-hidden="true" className="h-4 w-4" />
            <span>Digital Personal Data Protection (DPDP) Framework</span>
          </div>
          <span className="font-mono text-xs text-[#A1A1AA]">
            Rule 7 Effective Target: 13 May 2027
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 text-xs leading-relaxed text-[#A1A1AA]">
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-[#FAFAFA]">
              {siteConfig.compliance.dpdpFrameworkStatement}
            </h2>
            <p>
              Platform safeguards are structured around purpose-limited personal
              data collection, role-based access control, documented retention
              and deletion procedures, security incident playbooks, and
              technical/organizational safeguards.
            </p>
            <p>
              Designing with the DPDP framework in mind does not constitute a
              blanket claim of full DPDP compliance prior to operational audit
              and legal sign-off.
            </p>
          </div>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-4 space-y-2">
            <h3 className="font-mono text-xs font-semibold text-[#FAFAFA]">
              Phased Commencement & Rule 7 Clarification
            </h3>
            <p>
              The DPDP Act, 2023 and DPDP Rules, 2025 carry phased commencement
              dates. Rule 7 is scheduled to take effect 18 months after the
              Rules&apos; publication on{" "}
              <span className="font-mono text-[#FAFAFA]">13 November 2025</span>,
              calculated as{" "}
              <span className="font-mono text-[#F59E0B]">13 May 2027</span>.
            </p>
            <p>
              When Rule 7 takes effect, breach reporting requires intimation to
              affected Data Principals without delay, initial intimation to the
              Data Protection Board without delay, and detailed information to
              the Board within 72 hours (or longer permitted by the Board).
              Until then, Wishelier adheres to currently enforceable IT Act and
              CERT-In obligations.
            </p>
          </div>
        </div>
      </section>

      {/* No AI Training on Customer Code */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
          <Cpu aria-hidden="true" className="h-4 w-4" />
          <span>Customer Code & Workload Privacy</span>
        </div>
        <h2 className="text-lg font-semibold text-[#FAFAFA]">
          Wishelier does not use customer code or customer workloads to train AI models.
        </h2>
        <div className="grid gap-4 md:grid-cols-3 text-xs leading-relaxed text-[#A1A1AA]">
          <div className="rounded border border-[#27272A] bg-[#09090B] p-4">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              1. Running Your AI Agent
            </h3>
            <p className="mt-1.5">
              Your agents call external or self-hosted models from inside your
              sandbox; Wishelier supplies only the Linux execution boundary.
            </p>
          </div>
          <div className="rounded border border-[#27272A] bg-[#09090B] p-4">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              2. Execution Processing
            </h3>
            <p className="mt-1.5">
              Customer code and runtime inputs are processed transiently inside
              your microVM solely to execute commands and return output.
            </p>
          </div>
          <div className="rounded border border-[#27272A] bg-[#09090B] p-4">
            <h3 className="font-mono font-semibold text-[#FAFAFA]">
              3. No Model Training Usage
            </h3>
            <p className="mt-1.5">
              Wishelier does not ingest customer code, prompts, or outputs as
              model training datasets, subject to documented platform
              architecture and verified subprocessor agreements.
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-6 font-mono text-xs">
        <Link
          href="/legal/privacy"
          className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:text-[#FAFAFA]"
        >
          <span>Read Draft Privacy Policy</span>
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/legal"
          className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#FAFAFA]"
        >
          <span>Pre-Deployment Legal Review Checklist</span>
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
