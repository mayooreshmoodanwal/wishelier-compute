import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Service Level Agreement (Draft)",
  description:
    "Working draft SLA scoped exclusively to eligible dedicated or multi-node Agency / Scale contracts: 99.9% monthly uptime target and 10%/25%/50% service credits.",
  path: "/legal/sla",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Strict Contract Scope & Plan Exclusions",
    content: [
      `This Service Level Agreement applies exclusively to eligible ${siteConfig.sla.eligibleContracts.join(" or ")} contracts under the ${siteConfig.sla.eligiblePlan} plan where explicitly incorporated into a signed agreement.`,
      `Pay-As-You-Go, Startup / Pro, and other self-serve single-node plans are provided strictly on a best-effort basis and carry zero contractual financial uptime SLA or service credit remedies.`,
    ],
  },
  {
    title: "Monthly Uptime Target",
    content: [
      `For eligible Agency / Scale dedicated or multi-node deployments, Wishelier targets ${siteConfig.sla.targetMonthlyUptime}% monthly uptime.`,
      "99.9% is not represented as a platform-wide uptime guarantee across self-serve multi-tenant plans.",
    ],
    reviewNote:
      "Define exact mathematical Monthly Uptime Percentage formula, health-check measurement boundary, and measurement interval in signed customer MSA schedules.",
  },
  {
    title: "Service Credit Schedule (Credits Only)",
    content: [
      "Below-target monthly uptime on eligible contracts entitles the customer exclusively to service credits applied automatically to the next invoice, capped at 50% of monthly eligible contract fees per billing cycle:",
      "• 99.0% to below 99.9% monthly uptime: 10% service credit.",
      "• 95.0% to below 99.0% monthly uptime: 25% service credit.",
      "• Below 95.0% monthly uptime: 50% service credit.",
      siteConfig.sla.remedyDescription,
    ],
  },
  {
    title: "Exclusions",
    content: [
      `Scheduled maintenance announced at least ${siteConfig.sla.scheduledMaintenanceNoticeHours} hours in advance is excluded from downtime calculations.`,
      "Customer-caused resource exhaustion (such as OOM, disk saturation, or exceeding contracted node capacity), customer application errors, and force majeure events are excluded.",
    ],
    reviewNote:
      "Confirm claim verification log format, force majeure definition, and dispute window with legal counsel prior to executing enterprise MSAs.",
  },
];

export default function SlaPage() {
  return (
    <LegalDocumentLayout
      title="Service Level Agreement"
      subtitle="Working first draft strictly scoped to eligible Agency / Scale dedicated and multi-node contracts."
      sections={SECTIONS}
      currentPath="/legal/sla"
    />
  );
}
