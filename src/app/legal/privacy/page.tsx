import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description:
    "Working draft Privacy Policy for Wishelier Compute covering pilot intake, KYC records, execution metadata, CERT-In 180-day logs, DPDP alignment, and grievance contact placeholders.",
  path: "/legal/privacy",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Information Collected",
    content: [
      "Wishelier collects personal and organizational information only as needed to evaluate pilot requests, onboard and verify customer accounts, meter compute consumption, maintain platform security, and meet applicable legal obligations.",
    ],
  },
  {
    title: "Account and Identity Information",
    content: [
      "Initial pilot-interest submissions collect contact name, work email, project or company name, role, workload profile, regional preference, and optional telephone number.",
      "Production customer account onboarding requires verified email, verified Indian mobile number, and validated account details.",
    ],
  },
  {
    title: "KYC and Billing Information",
    content: [
      "For B2B GST invoicing, Wishelier collects valid 15-digit GSTIN (where applicable), registered business name, registered business address, and billing details. CIN is not requested from sole proprietorships or ordinary partnerships solely for issuing GST invoices.",
      "For enterprise postpaid (Net-15) and Master Services Agreement verification, applicable entity verification documents (Company PAN, CIN or LLPIN where applicable, registered address, authorized signatory, and finance contact details) are collected and stored under role-based access control.",
    ],
  },
  {
    title: "Workload and Execution Metadata",
    content: [
      "Execution telemetry records sandbox identifiers, vCPU and memory allocation, lifecycle timestamps (create, start, pause, resume, destroy), exit codes, and resource metering intervals.",
      "Wishelier does not use customer code or customer workloads to train AI models, subject to verified architecture and contractual terms.",
    ],
  },
  {
    title: "Logs and Operational Telemetry",
    content: [
      "ICT system and security audit logs are maintained for operational security, abuse detection, and CERT-In Section 70B(6) readiness for a rolling 180-day period within Indian jurisdiction.",
    ],
  },
  {
    title: "Payment-Related Information",
    content: [
      "Prepaid payments (intended via Cashfree or Razorpay supporting UPI, Indian credit/debit cards, and NetBanking) are processed through integrated payment gateway providers once active. Wishelier does not store raw payment card numbers or CVV credentials on compute nodes.",
    ],
    reviewNote:
      "Update this section with the finalized payment gateway entity name and privacy policy URL once gateway credentials are provisioned.",
  },
  {
    title: "Cookies and Analytics",
    content: [
      "This site avoids non-essential tracking cookies by default. Any future product analytics identifier configured via environment variables will only be enabled with updated cookie disclosure and appropriate consent controls.",
    ],
  },
  {
    title: "Purposes of Processing",
    content: [
      "Data is processed solely for provisioning isolated sandbox execution, preventing infrastructure abuse, calculating INR usage and GST invoices, responding to support/pilot requests, and fulfilling statutory reporting duties.",
    ],
  },
  {
    title: "Data Sharing and Subprocessors",
    content: [
      "Wishelier does not sell customer personal data. Subprocessors may include Indian data center infrastructure providers, payment gateway processors, and transactional email providers.",
    ],
    reviewNote:
      "Publish a verified subprocessor register prior to general availability confirming Indian vs cross-border data flows for every processor.",
  },
  {
    title: "Retention Periods",
    content: [
      "Specified subscriber/customer onboarding records covered by CERT-In Directions are retained for at least 5 years after account cancellation or withdrawal (or longer if required by law).",
      "ICT system security logs are retained for a rolling 180 days within Indian jurisdiction. Ephemeral sandbox disks are released on teardown; snapshot retention terms are finalized prior to GA.",
    ],
  },
  {
    title: "Deletion and Account Closure",
    content: [
      "Account closure requests remove active sandboxes and profile access while preserving statutory subscriber records and billing tax archives strictly for legally mandated retention windows.",
    ],
    reviewNote:
      "Counsel to review exact deletion SLA timelines and statutory override exceptions under Indian tax and IT laws.",
  },
  {
    title: "Security Practices",
    content: [
      "Controls include Linux/KVM + Firecracker hardware isolation, Jailer process confinement, role-restricted KYC storage, and NIC/NPL-traceable NTP time synchronization.",
    ],
  },
  {
    title: "Data Residency Scope",
    content: [
      siteConfig.compliance.indiaDataResidencyStatement,
      "Full 100% residency across backups, telemetry, support, and email subprocessors will only be asserted once each subsystem flow is end-to-end verified.",
    ],
  },
  {
    title: "Incident Communication",
    content: [
      "Reportable cybersecurity incidents follow CERT-In's 6-hour statutory reporting window, paired with an internal 24-hour customer notification target after initial scope assessment and future DPDP Rule 7 reporting workflows once effective (target 13 May 2027).",
    ],
  },
  {
    title: "Contact and Grievance Mechanism",
    content: [
      `Primary privacy and founder contact: ${siteConfig.brand.email}.`,
      "Grievance Officer: [Pending Formal Designation — Name, Address & Turnaround Timeline to be published before commercial GA].",
    ],
    reviewNote:
      "Insert designated Grievance Officer name, statutory contact address, and escalation SLA prior to launch.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      subtitle="Working first draft covering pilot-interest intake, customer account records, workload metadata, CERT-In retention distinctions, and DPDP framework alignment."
      sections={SECTIONS}
      currentPath="/legal/privacy"
    />
  );
}
