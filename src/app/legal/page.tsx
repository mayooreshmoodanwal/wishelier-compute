import Link from "next/link";
import { CheckSquare, FileText, AlertTriangle, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Legal Drafts & Pre-Launch Review Checklist",
  description:
    "Working policy drafts (Privacy, Terms, Acceptable Use, Security & Residency, SLA, Billing) and internal pre-deployment legal and tax review checklist.",
  path: "/legal",
});

const POLICY_DOCS = [
  {
    title: "Privacy Policy",
    href: "/legal/privacy",
    summary:
      "Data collection, KYC vs pilot intake, workload metadata, 180-day security logs, 5-year subscriber records, DPDP alignment, and grievance placeholders.",
  },
  {
    title: "Terms of Service",
    href: "/legal/terms",
    summary:
      "Eligibility, account security, resource limits, prepaid wallet rules, suspension, IP ownership, and pending liability/jurisdiction counsel review.",
  },
  {
    title: "Acceptable Use Policy",
    href: "/legal/aup",
    summary:
      "Prohibited workloads including illegal operations, malware distribution, unauthorized probing, credential theft, spam, and infrastructure abuse.",
  },
  {
    title: "Security and Data Residency Policy",
    href: "/legal/security-residency",
    summary:
      "Separation of technical boundary controls, provider facility assurances, 2027 audit roadmap, CERT-In obligations, and India residency scope.",
  },
  {
    title: "Service Level Agreement (SLA)",
    href: "/legal/sla",
    summary:
      "99.9% monthly uptime target scoped strictly to eligible Agency / Scale dedicated or multi-node signed contracts; service-credit remedies only.",
  },
  {
    title: "Billing and Refund Policy",
    href: "/legal/billing",
    summary:
      "Per-second INR billing, ₹500 minimum top-up, SAC 998315 GST rules, ₹0 wallet auto-pause behavior, Net-15 enterprise eligibility, and pending refund approval.",
  },
];

const PRE_DEPLOYMENT_CHECKLIST = [
  "Confirm registered legal entity name, CIN/LLPIN (if incorporated), and registered Delhi NCR office address.",
  "Verify 15-digit GSTIN and obtain CA / tax advisor sign-off on SAC 998315 classification and B2B tax invoice format before issuing commercial invoices.",
  "Designate and publish Grievance Officer / Data Protection contact details required under IT Act & DPDP rules.",
  "Approve final refund eligibility, disputed-charge handling, credit rollover/expiry, and ₹0 wallet retention/deletion windows.",
  "Finalize contractual jurisdiction, governing-law seat, and limitation-of-liability caps in Terms of Service and Enterprise MSAs.",
  "Audit all subprocessors (email, telemetry, support, payment gateways Cashfree/Razorpay) to document exact Indian vs non-Indian data flows.",
  "Configure and test security@wishelier.in alias forwarding before removing pending-alias disclosures.",
  "Verify underlying Indian data-center provider ISO/IEC 27001 and SOC 2 Type II scopes against deployment regions before naming providers.",
  "Review DPDP Rules 2025 commencement notifications prior to the scheduled 13 May 2027 Rule 7 effective date.",
];

export default function LegalIndexPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <div className="inline-flex items-center gap-2 rounded border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 font-mono text-[11px] text-[#F59E0B]">
          <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
          <span>FIRST-DRAFT POLICY SUITE · REQUIRES LEGAL & TAX REVIEW</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Legal & Policy Documentation
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          These documents represent responsible first drafts prepared for
          engineering, security, and legal review. Unconfirmed entity identifiers,
          jurisdiction clauses, and commercial refund rules are explicitly marked
          as placeholders rather than fabricated.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {POLICY_DOCS.map((doc) => (
          <Link
            key={doc.href}
            href={doc.href}
            className="group flex flex-col justify-between rounded border border-[#27272A] bg-[#111114] p-5 transition-colors duration-150 hover:border-[#F59E0B]"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
                <FileText aria-hidden="true" className="h-4 w-4" />
                <span>Draft Policy</span>
              </div>
              <h2 className="mt-2.5 text-base font-semibold text-[#FAFAFA]">
                {doc.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                {doc.summary}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#F59E0B] group-hover:text-[#FAFAFA]">
              <span>Inspect Draft</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </section>

      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
          <CheckSquare aria-hidden="true" className="h-4 w-4" />
          <span>Internal Legal-Review Checklist Before Commercial GA</span>
        </div>
        <h2 className="text-lg font-semibold text-[#FAFAFA]">
          Mandatory Sign-Off Gates Prior to Production Billing
        </h2>
        <ul className="space-y-2.5 text-xs leading-relaxed text-[#A1A1AA]">
          {PRE_DEPLOYMENT_CHECKLIST.map((item, idx) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="font-mono text-[#F59E0B]">
                [{(idx + 1).toString().padStart(2, "0")}]
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
