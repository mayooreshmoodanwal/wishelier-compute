import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Terms of Service (Draft)",
  description:
    "Working draft Terms of Service for Wishelier Compute covering account eligibility, sandbox limits, prepaid wallet rules, IP ownership, and pending counsel review items.",
  path: "/legal/terms",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Eligibility",
    content: [
      "Accounts may be opened only by individuals legally capable of forming binding contracts under applicable law or authorized representatives of valid business entities.",
    ],
    reviewNote:
      "Confirm legal entity details and minimum age / business authorization language.",
  },
  {
    title: "Account Security",
    content: [
      "Customers are responsible for securing API keys (WISHELIER_API_KEY), rotating compromised tokens promptly, and restricting key exposure to server-side environments.",
    ],
  },
  {
    title: "Acceptable Use",
    content: [
      "All workloads executed on Wishelier Compute are governed by the Acceptable Use Policy (/legal/aup). Abuse, malware hosting, or hypervisor probing results in immediate suspension.",
    ],
  },
  {
    title: "Resource Limits",
    content: [
      "Plan concurrency limits (Pay-As-You-Go: up to 15; Startup / Pro: up to 100; Agency / Scale: 500+ subject to contract) and session timeouts (1 hour PAYG; 24 hours Pro) apply to preserve multi-tenant stability.",
    ],
  },
  {
    title: "Service Availability",
    content: [
      "Pay-As-You-Go and Startup / Pro plans are offered on a best-effort availability basis with no contractual financial uptime SLA.",
      "The 99.9% monthly uptime SLA applies strictly to eligible dedicated or multi-node Agency / Scale contracts executed in writing.",
    ],
  },
  {
    title: "Pricing and Billing",
    content: [
      "Compute usage is metered per second at ₹0.00075/vCPU-second and ₹0.00025/GiB-second in INR, exclusive of 18% GST (SAC 998315). Separate storage, snapshot, or egress rates apply where published.",
    ],
  },
  {
    title: "Wallet and Payment Rules",
    content: [
      "Pay-As-You-Go (₹500 minimum top-up) and Startup / Pro operate strictly on a prepaid model. Active sandboxes pause automatically when wallet balance reaches ₹0.",
    ],
  },
  {
    title: "Suspension and Termination",
    content: [
      "Wishelier may suspend sandboxes upon ₹0 wallet depletion, policy violations, security anomalies, or statutory directives. Customer data is not silently destroyed during routine ₹0 balance auto-pause prior to published retention expiry.",
    ],
    reviewNote:
      "Define exact grace period, notice procedure, and post-termination data cleanup windows with counsel.",
  },
  {
    title: "Customer Responsibilities",
    content: [
      "Customers remain solely responsible for code, agent actions, third-party API calls initiated from sandboxes, and maintaining independent backups of critical artifacts.",
    ],
  },
  {
    title: "Data Ownership",
    content: [
      "Customers retain full ownership of their source code, scripts, and outputs executed inside Wishelier sandboxes. Wishelier does not claim ownership over customer workloads.",
    ],
  },
  {
    title: "Intellectual Property",
    content: [
      "Wishelier retains all rights in its control-plane software, orchestration tooling, site documentation, and trademarks.",
    ],
  },
  {
    title: "Liability Limitations",
    content: [
      "[PENDING LEGAL REVIEW — Exact limitation of liability cap (e.g., fees paid over preceding N months), indirect/consequential damages exclusions, and indemnification language to be finalized by legal counsel.]",
    ],
    reviewNote:
      "Never publish commercial terms without counsel-approved liability caps and statutory carve-outs under Indian contract law.",
  },
  {
    title: "Dispute Resolution",
    content: [
      `[PENDING LEGAL REVIEW — Governing law (India) and exclusive court/arbitration seat (e.g., Delhi NCR) subject to final incorporation details (${siteConfig.brand.legalEntityPlaceholder}).]`,
    ],
    reviewNote:
      "Confirm governing jurisdiction, arbitration clause, and notice mechanics prior to GA.",
  },
  {
    title: "Changes to Service and Terms",
    content: [
      "Material changes to pricing, limits, or terms will be notified in advance via registered account email and published revision timestamps.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocumentLayout
      title="Terms of Service"
      subtitle="Working first draft governing account onboarding, execution limits, prepaid usage, IP ownership, and pending legal liability/dispute provisions."
      sections={SECTIONS}
      currentPath="/legal/terms"
    />
  );
}
