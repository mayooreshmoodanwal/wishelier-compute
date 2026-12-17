import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Security and Data Residency Policy (Draft)",
  description:
    "Working draft Security & Data Residency Policy detailing Firecracker isolation, India residency scope, CERT-In 180-day logs, DPDP Rule 7 timeline, and 2027 audit roadmap.",
  path: "/legal/security-residency",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Isolation Architecture",
    content: [
      "Workloads execute inside hardware-virtualized Linux/KVM and AWS Firecracker microVMs paired with Jailer restrictions, separate guest kernels, and a minimal device surface.",
      "Overall isolation relies on complete stack hygiene (KVM, Firecracker, guest kernel, Jailer, host firewalling, and patching) rather than claiming any hypervisor is impossible to escape.",
    ],
  },
  {
    title: "India Data Residency Scope",
    content: [
      siteConfig.compliance.indiaDataResidencyStatement,
      "Primary compute runs in DEL-NCR-01 (Delhi NCR, India), with BOM-01 (Mumbai) provisioned on request and BLR-01 (Bengaluru) planned for Q2 2027.",
      "An absolute '100% Indian data residency' statement will be issued only after every subsystem (compute, persistent disks, snapshots, backups, control-plane state, logs, telemetry, support, object storage, email notifications, and subprocessors) is verified end-to-end.",
    ],
    reviewNote:
      "Complete end-to-end data-flow verification across all subprocessors before publishing any contractual residency warranty.",
  },
  {
    title: "Infrastructure-Provider Assurances vs. Wishelier Certifications",
    content: [
      siteConfig.compliance.infrastructureProviderNote,
      "Facility-level ISO/IEC 27001 certifications and SOC 2 Type II independent attestation reports belong to data-center infrastructure providers—not Wishelier.",
      `Wishelier's own organizational certifications remain on the 2027 roadmap: ISO/IEC 27001 (${siteConfig.compliance.iso27001Roadmap}) and SOC 2 Type I (${siteConfig.compliance.soc2Type1Roadmap}).`,
    ],
  },
  {
    title: "CERT-In Section 70B(6) Security Operations",
    content: [
      `ICT system security logs are retained for ${siteConfig.compliance.certInLogRetentionDays} rolling days within Indian jurisdiction and time-synchronized with NIC/NPL or NIC/NPL-traceable NTP sources.`,
      `Reportable cybersecurity incidents are filed with CERT-In within ${siteConfig.compliance.certInIncidentReportingHours} hours of notice.`,
      `Specified subscriber/customer onboarding records are retained separately for ${siteConfig.compliance.certInSubscriberRecordRetentionYears} years (or longer where required by law) after cancellation/withdrawal.`,
    ],
  },
  {
    title: "Incident Notification & DPDP Timeline",
    content: [
      "Wishelier maintains internal operational targets of 0–2 hours for detection/containment, 24 hours for initial customer communication after scope assessment, and 5 business days for written root-cause analysis.",
      "Under DPDP Rules, 2025, Rule 7 breach notification rules are scheduled to take effect 18 months after 13 November 2025 (13 May 2027), requiring intimation to affected Data Principals and initial Board notice without delay, followed by detailed Board reporting within 72 hours.",
    ],
  },
  {
    title: "No AI Training on Customer Code",
    content: [
      siteConfig.compliance.noTrainingClarification,
    ],
  },
];

export default function SecurityResidencyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Security and Data Residency Policy"
      subtitle="Working first draft documenting technical isolation boundaries, Indian infrastructure scope, CERT-In operations, and 2027 audit/DPDP timelines."
      sections={SECTIONS}
      currentPath="/legal/security-residency"
    />
  );
}
