import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Acceptable Use Policy (Draft)",
  description:
    "Working draft Acceptable Use Policy prohibiting illegal workloads, malware distribution, unauthorized probing, credential theft, spam, and infrastructure abuse.",
  path: "/legal/aup",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Illegal Workloads",
    content: [
      "Customers may not use Wishelier Compute to execute, facilitate, or store workloads violating Indian law or applicable laws in jurisdictions where customer operations occur.",
    ],
  },
  {
    title: "Abuse and Network Attacks",
    content: [
      "Denial-of-service attacks (DoS/DDoS), traffic amplification, packet spoofing, port scanning of external third-party networks without authorization, and brute-force attacks are strictly prohibited.",
    ],
  },
  {
    title: "Malware Distribution",
    content: [
      "Hosting, compiling for deployment, commanding, or distributing ransomware, worms, trojans, exploit kits, command-and-control nodes, or malicious payloads is prohibited. Legitimate defensive security research requires explicit prior written authorization.",
    ],
  },
  {
    title: "Unauthorized Access",
    content: [
      "Accessing third-party systems, accounts, or private endpoints without explicit authorization—including automated exploitation by autonomous agents—is strictly prohibited.",
    ],
  },
  {
    title: "Spam and Unsolicited Messaging",
    content: [
      "Operating bulk unsolicited email relays, SMS/messaging spam bots, or fraudulent scraping campaigns violates this policy.",
    ],
  },
  {
    title: "Credential Theft and Phishing",
    content: [
      "Hosting phishing pages, credential-harvesting infrastructure, token-stealing automation, or identity impersonation workloads is prohibited.",
    ],
  },
  {
    title: "Resource Abuse",
    content: [
      "Unauthorized cryptocurrency mining, deliberate CPU/I/O saturation intended to degrade shared hosts, or circumventing session/concurrency quotas (such as creating rotating accounts to evade limits) is prohibited.",
    ],
  },
  {
    title: "Prohibited Network Activities",
    content: [
      "Running open proxies, anonymous traffic relays, or bypassing host egress rules and DNS policies violates platform networking rules.",
    ],
  },
  {
    title: "Infrastructure and Tenant Integrity",
    content: [
      "Any attempt to probe, fuzz, escape, or interfere with KVM, Firecracker VMM, Jailer boundaries, host kernels, metadata services, or neighboring tenant workloads will result in immediate account termination and preservation of forensic logs for legal/CERT-In reporting.",
    ],
    reviewNote:
      "Confirm escalation procedures, customer notice exceptions for active abuse, and responsible vulnerability disclosure safe-harbor wording with legal counsel.",
  },
];

export default function AcceptableUsePolicyPage() {
  return (
    <LegalDocumentLayout
      title="Acceptable Use Policy"
      subtitle="Working first draft defining prohibited workloads, network abuse rules, and tenant/hypervisor integrity protections."
      sections={SECTIONS}
      currentPath="/legal/aup"
    />
  );
}
