import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  LegalDocumentLayout,
  type LegalSection,
} from "@/components/LegalDocumentLayout";

export const metadata = buildPageMetadata({
  title: "Billing and Refund Policy (Draft)",
  description:
    "Working draft Billing & Refund Policy covering prepaid INR wallet billing, ₹500 minimum top-up, SAC 998315 18% GST, ₹0 auto-pause, Net-15 enterprise eligibility, and items requiring legal/commercial review.",
  path: "/legal/billing",
});

const SECTIONS: LegalSection[] = [
  {
    title: "Prepaid Wallet Model & Minimum Top-Up",
    content: [
      "Pay-As-You-Go and Startup / Pro accounts operate strictly on a prepaid model.",
      `The minimum prepaid wallet top-up is ₹${siteConfig.pricing.minimumWalletTopUp} (exclusive of applicable GST).`,
      "Supported payment rails when payment gateway integration is enabled include UPI, Indian credit cards, Indian debit cards, and NetBanking (intended via Cashfree or Razorpay).",
    ],
  },
  {
    title: "Per-Second Billing & Usage Deductions",
    content: [
      `Active sandbox CPU is billed at ₹${siteConfig.pricing.rates.cpuPerVcpuSecond.toFixed(5)}/vCPU-second (₹${siteConfig.pricing.rates.cpuPerVcpuHour.toFixed(2)}/vCPU-hour) and RAM at ₹${siteConfig.pricing.rates.memoryPerGiBSecond.toFixed(5)}/GiB-second (₹${siteConfig.pricing.rates.memoryPerGiBHour.toFixed(2)}/GiB-hour).`,
      "Paused or hibernated compute charges drop to ₹0.00/second. Separate snapshot, disk, or egress rates apply where published and finalized.",
    ],
  },
  {
    title: "GST Classification & Invoicing",
    content: [
      `All published prices are in INR and exclusive of ${siteConfig.pricing.gst.percentage}% GST under SAC ${siteConfig.pricing.gst.sacCode} (${siteConfig.pricing.gst.sacDescription}).`,
      siteConfig.pricing.gst.disclosure,
    ],
    reviewNote:
      "SAC 998315 tax treatment, HSN/SAC invoice presentation, and TCS/TDS rules must be reviewed by the company's Chartered Accountant prior to issuing tax invoices.",
  },
  {
    title: "Included Monthly Credits & Promotional Pilot Credits",
    content: [
      "Startup / Pro (₹2,999/month) includes ₹1,500 in monthly compute credit. Promotional 1:1 matched pilot credits are offered up to ₹2,000 (Pay-As-You-Go) and ₹5,000 (Startup / Pro).",
      siteConfig.pricing.policies.creditRules.summary,
    ],
    reviewNote:
      "Specify exact credit draw-down order (included vs wallet balance), monthly credit expiry/non-rollover terms, and promotional match eligibility before GA.",
  },
  {
    title: "Wallet Exhaustion & Pause Behavior",
    content: [
      siteConfig.pricing.policies.walletSuspension.behavior,
      siteConfig.pricing.policies.walletSuspension.recoverySummary,
    ],
    reviewNote:
      "Finalize grace period (days before paused disk/snapshot reclamation) and replenishment notification hooks prior to general availability.",
  },
  {
    title: "Agency / Scale Commitments & Postpaid Eligibility",
    content: [
      "Agency / Scale defaults to a ₹35,000/month prepaid monthly compute commitment.",
      "Postpaid Net-15 payment terms via NEFT, RTGS, or IMPS are available exclusively under signed annual or enterprise agreements following entity KYC verification, and are never exposed as a self-serve option.",
    ],
  },
  {
    title: "Refund Rules & Disputed Charges",
    content: [
      "[PENDING LEGAL AND COMMERCIAL APPROVAL — Refund eligibility for unused prepaid wallet balances, accidental usage, subscription cancellations, and billing dispute resolution windows will be finalized after legal, CA, and payment-gateway policy review.]",
      `Until general availability terms are finalized, billing inquiries or invoice disputes may be directed to ${siteConfig.brand.email}.`,
    ],
    reviewNote:
      "Do not publish blanket 'no refunds' or unconditional refund guarantees without Indian consumer/payment-aggregator legal sign-off.",
  },
];

export default function BillingPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Billing and Refund Policy"
      subtitle="Working first draft detailing prepaid wallet mechanics, per-second INR metering, SAC 998315 GST presentation, Net-15 eligibility, and pending commercial refund rules."
      sections={SECTIONS}
      currentPath="/legal/billing"
    />
  );
}
