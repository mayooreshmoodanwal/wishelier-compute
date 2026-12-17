import Link from "next/link";
import { Wallet, ReceiptText, Building2, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { PricingGrid } from "@/components/PricingGrid";
import { CostCalculator } from "@/components/CostCalculator";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata = buildPageMetadata({
  title: "Pricing, Billing & GST",
  description:
    "Transparent per-second INR compute pricing (₹0.00075/vCPU-s, ₹0.00025/GiB-s), prepaid wallet rules, GST SAC 998315 invoicing, interactive calculator, and SLA eligibility.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-3 border-b border-[#27272A] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
          Pricing, Wallet & Tax Transparency
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#FAFAFA]">
          Per-second INR compute billing
        </h1>
        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          All listed compute prices and monthly plans are denominated in Indian
          Rupees (INR) and are exclusive of applicable 18% GST.
        </p>
      </header>

      <PricingGrid />

      <section aria-labelledby="calc-section-heading" className="space-y-4">
        <h2
          id="calc-section-heading"
          className="text-xl font-semibold text-[#FAFAFA]"
        >
          Estimate Monthly Compute & GST
        </h2>
        <CostCalculator />
      </section>

      {/* Wallet Model & Payment Methods */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
              <Wallet aria-hidden="true" className="h-4 w-4" />
              <span>Prepaid Wallet & Payment Model</span>
            </div>
            <StatusBadge
              status="confirmation_required"
              label="Gateway Integration Pending"
            />
          </div>
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Pay-As-You-Go & Startup / Pro Billing
          </h2>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • Strictly prepaid wallet model with a minimum top-up of{" "}
              <strong className="font-mono text-[#FAFAFA]">
                ₹{siteConfig.pricing.minimumWalletTopUp}
              </strong>
              .
            </li>
            <li>
              • Intended payment rails:{" "}
              {siteConfig.payments.prepaidMethods.join(", ")} (payment gateway
              integration via Cashfree or Razorpay is not yet live; provider
              branding and checkout appear only once verified credentials are
              connected).
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">At ₹0 wallet balance:</strong>{" "}
              {siteConfig.pricing.policies.walletSuspension.behavior}
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Recovery & Retention:</strong>{" "}
              {siteConfig.pricing.policies.walletSuspension.recoverySummary}
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Credits & Rollover:</strong>{" "}
              {siteConfig.pricing.policies.creditRules.summary}
            </li>
          </ul>
        </section>

        <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <Building2 aria-hidden="true" className="h-4 w-4" />
            <span>Agency / Scale & Postpaid Terms</span>
          </div>
          <h2 className="text-lg font-semibold text-[#FAFAFA]">
            Enterprise Commitments & Contractual SLA Scope
          </h2>
          <ul className="space-y-2 text-xs leading-relaxed text-[#A1A1AA]">
            <li>
              • Default Agency / Scale model: ₹35,000/month prepaid monthly
              compute commitment.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">Postpaid Net-15:</strong>{" "}
              Available via{" "}
              {siteConfig.payments.enterprisePostpaid.methods.join(", ")} strictly
              under signed annual or enterprise agreements (never self-serve).
              Requires entity KYC/corporate verification.
            </li>
            <li>
              • <strong className="text-[#FAFAFA]">SLA Eligibility:</strong>{" "}
              The {siteConfig.sla.targetMonthlyUptime}% monthly uptime SLA
              applies{" "}
              <strong className="text-[#FAFAFA]">only</strong> to eligible{" "}
              {siteConfig.sla.eligibleContracts.join(" / ")} Agency / Scale
              contracts. Pay-As-You-Go and Startup / Pro are best-effort
              services with no financial SLA.
            </li>
          </ul>

          <div className="rounded border border-[#27272A] bg-[#09090B] p-3 font-mono text-xs">
            <p className="text-[#FAFAFA]">
              Agency / Scale Service Credit Schedule (Credits Only · 50% Cap)
            </p>
            <div className="mt-2 space-y-1 text-[#A1A1AA]">
              {siteConfig.sla.credits.map((tier) => (
                <div key={tier.rangeLabel} className="flex justify-between">
                  <span>{tier.rangeLabel}</span>
                  <span className="text-[#F59E0B]">{tier.creditPercent}% credit</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* GST & Invoicing Rules */}
      <section className="rounded border border-[#27272A] bg-[#111114] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
            <ReceiptText aria-hidden="true" className="h-4 w-4" />
            <span>GST, SAC Classification & Invoicing</span>
          </div>
          <span className="font-mono text-xs text-[#A1A1AA]">
            SAC {siteConfig.pricing.gst.sacCode} · {siteConfig.pricing.gst.percentage}% GST
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 text-xs leading-relaxed text-[#A1A1AA]">
          <div className="space-y-2">
            <p>
              <strong className="text-[#FAFAFA]">Service Classification:</strong>{" "}
              SAC {siteConfig.pricing.gst.sacCode} —{" "}
              {siteConfig.pricing.gst.sacDescription}.
            </p>
            <p>{siteConfig.pricing.gst.disclosure}</p>
            <p>
              Registered GSTIN is intentionally omitted until entity
              registration verification and Chartered Accountant / tax advisor
              review are completed prior to commercial invoicing.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-[#FAFAFA]">
              B2B GST Invoice Requirements
            </p>
            <ul className="space-y-1">
              <li>• Valid 15-digit GSTIN (where registered)</li>
              <li>• Registered business name</li>
              <li>• Registered business address & billing details</li>
              <li>
                • Sole proprietorships and ordinary partnerships are not asked
                for a CIN merely to receive a B2B GST invoice.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-6 text-xs">
        <div className="flex items-center gap-2 text-[#A1A1AA]">
          <ShieldAlert aria-hidden="true" className="h-4 w-4 text-[#F59E0B]" />
          <span>
            Snapshot storage and outbound egress rates are marked for
            confirmation prior to GA billing.
          </span>
        </div>
        <div className="flex gap-4 font-mono">
          <Link href="/legal/billing" className="text-[#F59E0B] hover:underline">
            Billing Policy
          </Link>
          <Link href="/legal/sla" className="text-[#F59E0B] hover:underline">
            SLA Terms
          </Link>
        </div>
      </div>
    </div>
  );
}
